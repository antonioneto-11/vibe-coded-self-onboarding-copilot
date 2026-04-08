<script>
  import {onMount} from 'svelte';
  import {SurveyCreator} from 'survey-creator-js';
  import 'survey-core/survey-core.min.css';
  import 'survey-creator-core/survey-creator-core.min.css';
  import SurveyCreatorTheme from 'survey-creator-core/themes';
  import {registerCreatorTheme} from 'survey-creator-core';
  import api from 'Utility/api';
  import {ApiTarget} from 'Types/api';

  export let formDefinition = {};
  export let isDirty = false;

  let creator;
  let questionTypes = [];

  const getQuestionTypes = async () => {
    const body = await api.getJson(
      ApiTarget.V1,
      '/form_builder/question_types'
    );
    return body;
  };

  const initializeCreator = types => {
    const creatorOptions = {
      showLogicTab: false,
      isAutoSave: false,
      showPreviewTab: true,
      showJSONEditorTab: false,
      showTranslationTab: false,
      showSurveyHeader: false,
      showSurveyTitle: false,
      showObjectTitles: false,
      useElementTitles: false,
      questionTypes: types,
    };

    registerCreatorTheme(SurveyCreatorTheme);
    creator = new SurveyCreator(creatorOptions);

    creator.JSON = formDefinition;
    creator.onModified.add(() => {
      saveSurveyData();
      isDirty = true;
    });
    creator.saveSurveyFunc = async (saveNo, callback) => {
      await saveSurveyData();
      callback(saveNo, true);
    };
    creator.render('surveyCreatorContainer');
  };

  const saveSurveyData = async () => {
    formDefinition = creator.JSON;
  };

  onMount(async () => {
    questionTypes = await getQuestionTypes();
    initializeCreator(questionTypes);
  });
</script>

<div id="surveyCreatorContainer" data-testid="form-builder" />

<style>
  #surveyCreatorContainer {
    height: 80vh;
    width: 100%;
  }
</style>
