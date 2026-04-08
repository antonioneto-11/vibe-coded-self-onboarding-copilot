import Quill from 'quill';
import {podcastIframe} from 'Utility/editor/podcast';

const BlockEmbed = Quill.import('blots/block/embed');
export class Podcast extends BlockEmbed {
  static create(value: string) {
    const iframeContent = podcastIframe(value);
    const node = super.create(value);
    node.setAttribute('srcdoc', iframeContent);
    node.setAttribute('frameborder', '0');
    node.setAttribute('allowfullscreen', true);
    node.setAttribute('width', '100%');
    iframeContent.includes('open.spotify.com')
      ? node.setAttribute('height', '410px')
      : node.setAttribute('height', '200px');
    return node;
  }
  static value(node: HTMLElement) {
    const source = node.getAttribute('srcdoc');
    return source;
  }
}

export const toolbarOptionsDefault: ToolbarOptions = [
  [{font: []}, {size: []}],
  [{color: []}, {background: []}],
  [
    {header: '1'},
    {header: '2'},
    'blockquote',
    'link',
    'image',
    'video',
    'code-block',
  ],
  [{list: 'ordered'}, {list: 'bullet'}, {indent: '-1'}, {indent: '+1'}],
  ['bold', 'italic', 'underline', 'strike'],
  [{align: []}],
  ['podcast'],
  ['emoji'],
];

export type ToolbarOptions = Array<
  Array<
    | {header: '1' | '2' | '3' | '4' | '5' | '6' | boolean}
    | {font: string[]}
    | {size: string[]}
    | {color: string[]}
    | {background: string[]}
    | {align: string[]}
    | {list: 'ordered' | 'bullet'}
    | {indent: '-1' | '+1'}
    | {script: 'sub' | 'super'}
    | {direction: 'rtl'}
    | {header: [1, 2, 3, 4, 5, 6, false]}
    | {font: string[]}
    | {size: string[]}
    | 'blockquote'
    | 'code-block'
    | 'bold'
    | 'italic'
    | 'underline'
    | 'strike'
    | 'link'
    | 'image'
    | 'video'
    | 'podcast'
    | 'clean'
    | 'emoji'
  >
>;
