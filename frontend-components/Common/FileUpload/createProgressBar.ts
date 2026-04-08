import ProgressBar from 'progressbar.js';
import type Path from 'progressbar.js/path';
import type {ProgressBarLineProps} from 'Types/common/FileUpload/types';
import {getElementById} from 'Utility/document';

interface PathWithText extends Path<SVGPathElement> {
  setText(value: string): void;
}

export const createProgressBar = (
  progressBarContainerId: string,
  props: ProgressBarLineProps
) => {
  const element = getElementById(progressBarContainerId as string);

  const mergedProps = {
    ...props,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    step: (state: any, bar: any) => {
      (bar as PathWithText).setText(Math.round(bar.value() * 100) + ' %');
    },
  };

  return new ProgressBar.Line(element, mergedProps);
};
