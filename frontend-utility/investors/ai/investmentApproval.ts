import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {
  type AiApprovalCreateResponse,
  type AiApprovalStatusResponse,
  aiApprovalStates,
  pollInterval,
  jobId,
  approvalId,
  accreditationDetails,
  rejectEmail,
} from 'Store/deals/investors/ai/InvestmentApprovalStore';
import {get} from 'svelte/store';
import {alertStore} from 'Store/LocalAlertStore';

const fetchApprovalStatus = async (
  investor_id: string,
  deal_id: string,
  specificJobId?: string
): Promise<AiApprovalStatusResponse | null> => {
  try {
    const jobIdToUse = specificJobId || get(jobId);
    const url = jobIdToUse
      ? `deals/${deal_id}/investors/${investor_id}/ai/approval/status?job_id=${jobIdToUse}`
      : `deals/${deal_id}/investors/${investor_id}/ai/approval/status`;

    const response = await api.get(ApiTarget.V1, url);

    if (response.ok) {
      const body = await response.json();
      return body as AiApprovalStatusResponse;
    } else if (response.status === 404) {
      return null;
    } else {
      throw new Error(`Server Error: ${response.status}`);
    }
  } catch (error) {
    console.warn('Error fetching approval status:', error);
    throw error;
  }
};

const processApprovalResponse = (
  response: AiApprovalStatusResponse | null,
  context: 'polling' | 'initial_check'
): boolean => {
  if (!response) {
    if (context === 'polling') {
      stopPolling();
    }
    aiApprovalStates.set({
      ...get(aiApprovalStates),
      isGenerating: false,
      isResponseReady: false,
    });
    return false;
  }

  if (!response.success) {
    if (context === 'polling') {
      stopPolling();
      alertStore.setAlert({
        type: 'danger',
        message: `Error checking status: ${response.message}`,
      });
    }
    aiApprovalStates.set({
      ...get(aiApprovalStates),
      isGenerating: false,
      isResponseReady: false,
    });
    return false;
  }

  const {status, result, error} = response;

  switch (status) {
    case 'completed':
      if (result) {
        if (context === 'polling') {
          stopPolling();
        }
        accreditationDetails.set(result);
        aiApprovalStates.set({
          ...get(aiApprovalStates),
          isGenerating: false,
          isResponseReady: true,
        });
        return true;
      }
      break;

    case 'failed':
      if (context === 'polling') {
        stopPolling();
        alertStore.setAlert({
          type: 'danger',
          message: `AI approval failed: ${error || 'Unknown error'}`,
        });
      }
      aiApprovalStates.set({
        ...get(aiApprovalStates),
        isGenerating: false,
        isResponseReady: false,
      });
      return false;

    case 'processing':
    case 'pending':
      if (context === 'initial_check') {
        aiApprovalStates.set({
          ...get(aiApprovalStates),
          isGenerating: false,
          isResponseReady: false,
        });
        return false;
      }
      return false;

    default:
      if (context === 'polling') {
        stopPolling();
        alertStore.setAlert({
          type: 'danger',
          message: `Unknown status: ${status}`,
        });
      }
      aiApprovalStates.set({
        ...get(aiApprovalStates),
        isGenerating: false,
        isResponseReady: false,
      });
      return false;
  }

  return false;
};

export const pollStatus = async (investor_id: string, deal_id: string) => {
  try {
    const response = await fetchApprovalStatus(investor_id, deal_id);
    processApprovalResponse(response, 'polling');
  } catch (error) {
    console.error('Error checking approval status', error);
    stopPolling();
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
    alertStore.setAlert({
      type: 'danger',
      message: 'Error checking approval status: ' + error,
    });
  }
};

export const stopPolling = () => {
  if (get(pollInterval)) {
    clearInterval(get(pollInterval));
    pollInterval.set(null);
  }
};

export const startPolling = (investor_id: string, deal_id: string) => {
  pollInterval.set(
    setInterval(() => {
      pollStatus(investor_id, deal_id);
    }, 2000)
  );
};

export const checkExistingAnalysis = async (
  investor_id: string,
  deal_id: string
): Promise<boolean> => {
  try {
    const response = await fetchApprovalStatus(investor_id, deal_id, null);
    return processApprovalResponse(response, 'initial_check');
  } catch (_error) {
    aiApprovalStates.set({
      ...get(aiApprovalStates),
      isGenerating: false,
      isResponseReady: false,
    });
    return false;
  }
};

export const searchAccreditation = async (
  deal_id: string,
  investor_id: string
) => {
  aiApprovalStates.set({...get(aiApprovalStates), isGenerating: true});
  try {
    const response = (await api.postJson(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/ai/approval`,
      {}
    )) as AiApprovalCreateResponse;

    if (response.success && response.job_id) {
      jobId.set(response.job_id);
      if (response.approval_id) {
        approvalId.set(response.approval_id);
      }
      // Start polling for status
      startPolling(investor_id, deal_id);
    } else {
      aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
      alertStore.setAlert({
        type: 'danger',
        message: `Error creating approval request: ${
          response.message || 'Unknown error'
        }`,
      });
    }
  } catch (error) {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
    alertStore.setAlert({
      type: 'danger',
      message: 'Error creating approval request: ' + error,
    });
  }
};

export const accreditInvestor = async (
  deal_id: string,
  investor_id: string
) => {
  try {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: true});

    const response = (await api.put(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/verification_506c_request`,
      {
        body: JSON.stringify({
          state: 'approved',
          verification506c_request: {
            expiration_at: new Date(Date.now() + 3 * 30 * 24 * 60 * 60 * 1000)
              .toISOString()
              .split('T')[0],
          },
        }),
        headers: {'Content-Type': 'application/json'},
      }
    )) as {ok: boolean};

    if (response.ok) {
      aiApprovalStates.set({...get(aiApprovalStates), openModal: false});
      alertStore.setAlert({
        type: 'success',
        message: 'Investor 506c verification approved successfully!',
      });
      globalThis.location.reload();
    } else {
      alertStore.setAlert({
        type: 'danger',
        message: 'Error approving 506c verification: Unknown error',
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Error accrediting investor: ' + error,
    });
  } finally {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
  }
};

export const approveSearchEntities = async (
  deal_id: string,
  investor_id: string
) => {
  try {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: true});

    const response = (await api.postJson(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/ai/approval/update_all_search_entities`,
      {}
    )) as {success: boolean; message: string};

    if (response.success) {
      aiApprovalStates.set({...get(aiApprovalStates), openModal: false});
      alertStore.setAlert({
        type: 'success',
        message: 'Investor search entities approved successfully!',
      });
      globalThis.location.reload();
    } else {
      alertStore.setAlert({
        type: 'danger',
        message:
          'Error approving search entities: ' +
          (response.message || 'Unknown error'),
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Error approving search entities: ' + error,
    });
  } finally {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
  }
};

export const revertAutoApproval = async (
  deal_id: string,
  investor_id: string
) => {
  try {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: true});

    const response = (await api.postJson(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/ai/approval/revert_auto_approval`,
      {}
    )) as {success: boolean; message: string; reverted_count?: number};

    if (response.success) {
      aiApprovalStates.set({
        ...get(aiApprovalStates),
        openModal: false,
        isGenerating: false,
      });
      alertStore.setAlert({
        type: 'success',
        message:
          response.message || 'Auto-approved entities reverted successfully!',
      });
      globalThis.location.reload();
    } else {
      aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
      const errorMessage =
        'Error reverting auto-approval: ' +
        (response.message || 'Unknown error');
      const error = new Error(errorMessage);
      alertStore.setError(error);
    }
  } catch (error) {
    const errorObj = error instanceof Error ? error : new Error(String(error));
    alertStore.setError(errorObj);
  } finally {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
  }
};

export const sendEmail = async (deal_id: string, investor_id: string) => {
  try {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: true});
    const aiDetails = get(accreditationDetails);
    const userDetails = get(rejectEmail);
    const response = (await api.postJson(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/ai/approval/send_email`,
      {
        subject: userDetails.subject || aiDetails.email_subject,
        body: userDetails.body || aiDetails.email_body,
        search_entities: aiDetails.search_entities || [],
      }
    )) as {success: boolean; message: string};
    if (response.success) {
      aiApprovalStates.set({...get(aiApprovalStates), openModal: false});
      alertStore.setAlert({
        type: 'success',
        message: 'Email sent successfully!',
      });
    } else {
      alertStore.setAlert({
        type: 'danger',
        message:
          'Error sending email: ' + (response.message || 'Unknown error'),
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Error sending email: ' + error,
    });
  } finally {
    aiApprovalStates.set({...get(aiApprovalStates), isGenerating: false});
  }
};

export const startEditing = () => {
  rejectEmail.set({
    subject: get(accreditationDetails).email_subject,
    body: get(accreditationDetails).email_body,
  });
  aiApprovalStates.set({...get(aiApprovalStates), isEditingEmail: true});
};

export const saveEdit = () => {
  accreditationDetails.set({
    ...get(accreditationDetails),
    email_subject: get(rejectEmail).subject,
    email_body: get(rejectEmail).body,
  });
  aiApprovalStates.set({...get(aiApprovalStates), isEditingEmail: false});
};

export const cancelEdit = () => {
  rejectEmail.set({
    subject: get(accreditationDetails).email_subject,
    body: get(accreditationDetails).email_body,
  });
  aiApprovalStates.set({...get(aiApprovalStates), isEditingEmail: false});
};

export const saveFeedback = async (
  deal_id: string,
  investor_id: string,
  job_id: string,
  feedback_type: string
) => {
  try {
    await api.postJson(
      ApiTarget.V1,
      `deals/${deal_id}/investors/${investor_id}/ai/approval/feedback`,
      {
        job_id,
        feedback_type,
      }
    );
  } catch (error) {
    const errorMessage =
      error && typeof error === 'object' && 'message' in error
        ? error.message
        : String(error);
    alertStore.setAlert({
      type: 'danger',
      message: errorMessage,
    });
  }
};
