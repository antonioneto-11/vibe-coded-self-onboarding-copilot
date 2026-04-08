<script lang="ts">
  import {onMount, createEventDispatcher} from 'svelte';
  import {Model} from 'survey-core';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {
    theme,
    transformSurveyData,
    fetchCustomForm,
  } from 'Utility/commons/customForm';
  import {reservationId} from 'Store/ttwStore';
  import 'survey-js-ui';
  import {getElementById} from 'Utility/document';

  export let surveyJSON = {};

  let survey = new Model(surveyJSON);
  let surveyElement;
  const dispatch = createEventDispatcher();

  onMount(async () => {
    if (surveyElement) {
      try {
        const surveySchema = await fetchCustomForm($reservationId);
        survey = new Model(surveySchema);
        survey.showCompletedPage = false;
        survey.applyTheme(theme);
        survey.render(surveyElement);

        survey.onComplete.add(sender => {
          const transformedData = transformSurveyData(sender);
          dispatch('submit', {data: transformedData});
        });

        survey.onValueChanged.add(sender => {
          const transformedData = transformSurveyData(sender);
          dispatch('valueChanged', {data: transformedData});
        });

        setTimeout(() => {
          const container = getElementById('surveyElement');
          if (container) {
            survey.render(container);
          }
        }, 0);
      } catch (error) {
        console.error('Error loading survey:', error);
      }
    }
  });
</script>

<head>
  <link
    rel="stylesheet"
    href="https://unpkg.com/survey-core/survey-core.min.css"
    type="text/css"
  />
</head>

<CatalystApp>
  <div class="survey-container w-full">
    <div
      bind:this={surveyElement}
      id="surveyElement"
      data-testid="survey-element"
    />
  </div>
</CatalystApp>

<style lang="scss">
  #surveyElement {
    width: 31.25rem;
  }
</style>
