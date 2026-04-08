<script lang="ts">
  import {onMount} from 'svelte';
  import data from '@emoji-mart/data';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import type {GetContextForm} from 'Types/event';
  import {getContext} from 'svelte';
  import {Picker} from 'emoji-mart';
  import {debounce} from 'lodash';
  import type {
    Emoji,
    EmojiPickerEvent,
  } from 'Utility/commons/emojis/emojisUtilities';
  import {getEmojis} from 'Utility/commons/emojis/emojisUtilities';

  export let id: string = '';
  export let name: string = '';
  export let label: string = '';
  export let placeholder: string = '';
  export let value: string = '';
  export let maxLength: number = null;
  export let pickerTheme: 'light' | 'dark' = 'light';
  export let emojiPreviewPosition: 'top' | 'bottom' | 'none' = 'none';

  type EmojiMartProps = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any;
    theme: string;
    previewPosition: string;
    onEmojiSelect: Function;
    onClickOutside: Function;
  };

  const {errors, onInput: handleInput} = getContext('form') as GetContextForm;
  // Regex for closed colon-noted emojis :[something]:
  const colonEmojiRegex = /:[\w+]+:/g;
  // Regex for opened colon-noted emojis :[something] (suggestions)
  const suggestionEmojiRegex = /:[\w+]+(?![^ ])/g;

  let input: HTMLInputElement;
  let picker: HTMLDivElement;
  let showPicker: boolean = false;
  let suggestionsArray: Emoji[] = [];
  let emojiText: string = '';

  const togglePicker = (event: Event) => {
    input.focus();
    event.stopPropagation();
    showPicker = !showPicker;
  };

  const handleAddEmoji = (event: EmojiPickerEvent) => {
    input.dispatchEvent(new Event('input'));
    // Getting input cursor position
    const cursorPosition = input?.selectionStart || 0;
    const inputValue = input.value;

    const newText =
      inputValue.substring(0, cursorPosition) +
      event.native +
      inputValue.substring(cursorPosition);

    if (!maxLength || (maxLength && newText.length <= maxLength)) {
      value = newText;
      // Calculate new cursor position after the change
      const newcursorPosition = cursorPosition + event.native.length;
      input.selectionStart = newcursorPosition;
      input.selectionEnd = newcursorPosition;

      // Re-positioning cursor
      setTimeout(() => {
        input.dispatchEvent(new Event('keyup'));
        input.setSelectionRange(newcursorPosition, newcursorPosition);
      });
      input.focus();
    }
  };

  const handleClickOutside = (): void => {
    showPicker = false;
  };

  const insertEmoji = (
    emoji: Emoji,
    suggestedEmoji: boolean,
    entryText?: string
  ): void => {
    const value = input.value;
    const nativeEmoji = emoji?.skins[0].native;

    // The match (opened or closed) will be replace with the native emoji
    if (suggestedEmoji) {
      input.value = value.replace(`:${emojiText}`, nativeEmoji);
      suggestionsArray = [];
    } else if (entryText && entryText === emoji?.id) {
      input.value = value.replace(`:${entryText}:`, nativeEmoji);
    }
    input.dispatchEvent(new Event('input'));
  };

  const searchSuggestions = async text => {
    // As the input value changes, it search coincidences of open colon-noted emojis :[something]
    // for showing suggestions below input
    const suggestionMatch = text.match(suggestionEmojiRegex);
    if (suggestionMatch && suggestionMatch.length) {
      // Extracting the text to search from colon pattern and populating suggestions array
      emojiText = suggestionMatch[suggestionMatch.length - 1].slice(1);
      const emojiIndex = await getEmojis(emojiText);
      suggestionsArray = emojiIndex.slice(0, 15);
    } else {
      suggestionsArray = [];
    }
  };

  const handleInputChange = async () => {
    if (input?.value) {
      searchSuggestions(input?.value);

      // Start searching for coincidences of closed colon-noted emojis :[something]:
      const closeMatch = input?.value.match(colonEmojiRegex);

      if (closeMatch) {
        // Stracting the text to search from colon pattern
        const entryText = closeMatch[closeMatch.length - 1].slice(1, -1);
        const emojiIndex = await getEmojis(entryText);

        if (emojiIndex?.length) {
          insertEmoji(emojiIndex[0], false, entryText);
        }
      }
    }
  };

  const emojiPickerProps: EmojiMartProps = {
    data,
    theme: pickerTheme,
    previewPosition: emojiPreviewPosition,
    onEmojiSelect: handleAddEmoji,
    onClickOutside: handleClickOutside,
  };

  onMount(() => {
    const emojiPicker = new Picker(
      emojiPickerProps
    ) as unknown as HTMLDivElement;
    picker.appendChild(emojiPicker);
  });

  $: if (value) {
    $errors[name] = {error: null, messages: Array(1), fullErrorMessage: ''};
  }
</script>

<div class="form-group">
  <label for="headline">{label}</label>
  <div class="form-group string optional with-emoji">
    <input
      {id}
      class="form-control"
      class:is-invalid={$errors?.[name]?.error}
      {placeholder}
      {name}
      type="text"
      bind:this={input}
      bind:value
      on:keyup
      on:input
      on:input={handleInput}
      on:input={debounce(handleInputChange, 250)}
      data-testid="input-{name}"
      maxlength={maxLength}
    />
    <div class="emoji-toggle-container">
      <div
        class="emoji-toggler"
        on:click={event => togglePicker(event)}
        on:keydown={event => togglePicker(event)}
        role="button"
        tabindex="0"
      >
        <slot name="emoji-toggler-icon">
          <div data-testid="picker-button">
            <i class="far fa-grin-alt" />
          </div>
        </slot>
      </div>
      <div
        class="emoji-picker"
        class:hidden={!showPicker}
        bind:this={picker}
        data-testid="emoji-picker"
      />
    </div>
  </div>
  {#if $errors?.[name]?.error}
    <div class="error-message" data-testid="error-message">
      {$errors?.[name]?.fullErrorMessage}
    </div>
  {/if}
  {#if suggestionsArray?.length > 0}
    <div
      class="suggestions"
      data-testid="suggestions-box"
      transition:slide={{duration: 300, easing: sineInOut}}
    >
      {#each suggestionsArray as emoji}
        <div
          class="emoji-suggestion"
          title={emoji.skins[0].shortcodes}
          on:click={() => insertEmoji(emoji, true)}
          on:keydown={() => insertEmoji(emoji, true)}
          role="button"
          tabindex="0"
        >
          {emoji.skins[0].native}
        </div>
      {/each}
    </div>
  {/if}
</div>

<style lang="postcss">
  .emoji-toggle-container {
    position: relative;
  }

  .emoji-picker {
    position: absolute;
    top: 2.5rem;
    right: 0;
    z-index: 1;
  }

  .with-emoji {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.4rem;
  }

  .emoji-toggler {
    cursor: pointer;
    position: relative;
    padding: 6px 8px 1px 8px;
    border-radius: 4px;
    transition: background-color ease-in-out 0.2s;

    &:hover {
      background-color: #1616160f;
    }
  }

  .suggestions {
    padding-left: 0.2rem;
  }

  .emoji-suggestion {
    display: inline-block;
    margin-right: 0.1rem;
    margin-bottom: 0.3rem;
    padding: 6px 8px 1px 8px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background-color: #1616160f;
    }
  }

  .error-message {
    display: block;
    width: 100%;
    margin-top: 0.25rem;
    font-size: 80%;
    color: #cc5c33;
  }
</style>
