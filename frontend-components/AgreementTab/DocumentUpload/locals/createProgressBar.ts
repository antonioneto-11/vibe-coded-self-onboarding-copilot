import ProgressBar from 'progressbar.js';
import type Path from 'progressbar.js/path';
import {getElementById} from 'Utility/document';

export const createProgressBar = (progressBarContainerId: string) => {
  /**
   * @description We need to get the element from the DOM using `getElementById` because ProgressBar.js library uses `document`
   * to get the element, and in the Embeddable flow, the `document` can't be accessed.
   *
   * @see https://github.com/kimmobrunfeldt/progressbar.js/blob/1f0ebf3afc00764fd4024181e8236c9bdce75463/src/shape.js#L68-L77
   */
  const element = getElementById(progressBarContainerId);

  return new ProgressBar.Line(element, {
    color: '#2e9990',
    duration: 0,
    easing: 'easeInOut',
    svgStyle: {borderRadius: '10px 10px', width: '100%', height: '100%'},
    trailColor: '#EAECF0',
    trailWidth: 4,
  });
};

/*
 * The following interface is a workaround for the issue with the TS in the ProgressBar library.
 * Originally, the library provides the method, however, it is not present in the type definition.
 * See documentation: https://kimmobrunfeldt.github.io/progressbar.js/#example-custom-animation
 */
interface PathWithText extends Path<SVGPathElement> {
  setText(value: string): void;
}

export const createProgressBarWithPercent = (
  progressBarContainerId: string
) => {
  /**
   * @description We need to get the element from the DOM using `getElementById` because ProgressBar.js library uses `document`
   * to get the element, and in the Embeddable flow, the `document` can't be accessed.
   *
   * @see https://github.com/kimmobrunfeldt/progressbar.js/blob/1f0ebf3afc00764fd4024181e8236c9bdce75463/src/shape.js#L68-L77
   */
  const element = getElementById(progressBarContainerId as string);

  return new ProgressBar.Line(element, {
    color: '#2e9990',
    duration: 0,
    easing: 'easeInOut',
    strokeWidth: 1,
    svgStyle: {
      borderRadius: '10px 10px',
      marginRight: '1rem',
    },
    trailColor: '#EAECF0',
    trailWidth: 1,
    text: {
      style: {
        color: '#000',
        whiteSpace: 'nowrap',
        fontSize: '0.75rem',
      },
      value: '%',
      autoStyleContainer: false,
    },
    step: (state, bar) => {
      (bar as PathWithText).setText(Math.round(bar.value() * 100) + ' %');
    },
  });
};
