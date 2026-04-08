import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import type {ProgressReport} from 'Store/companiesStore';
import {getCompanyIdFromUrl} from 'Utility/url';

const companyId = getCompanyIdFromUrl();

export const getSetupProgress = async (): Promise<ProgressReport> => {
  try {
    const url: URL = new URL(
      `/companies/${companyId}/load_company_setup_progress`,
      originURL
    );
    const response = await fetchWithAuth(url.toString(), {
      method: 'GET',
      headers: {'content-type': 'application/json'},
    });

    const progressResponse = await response.json();
    return {
      progressRate: progressResponse.progress_rate,
      pendingSteps: progressResponse.pending_steps,
      parentCount: progressResponse.parent_count,
      pendingCount: progressResponse.pending_count,
      stepLabels: progressResponse.step_labels,
    };
  } catch (error) {
    return error;
  }
};

export const completeOnboarding = async (): Promise<void> => {
  try {
    const url: URL = new URL(
      `/companies/${companyId}/complete_onboardings`,
      originURL
    );

    await fetchWithAuth(url.toString(), {
      method: 'POST',
      headers: {'content-type': 'application/json'},
    });
  } catch (error) {
    return error;
  }
};
