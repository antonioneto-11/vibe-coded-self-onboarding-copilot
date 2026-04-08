export type FileUpload = {
  file: File;
  uploading: boolean;
  uploaded: boolean;
  progressBarContainerId: string;
};

export type ProgressBarLineProps = {
  color: string;
  duration: number;
  easing?: string;
  strokeWidth: number;
  svgStyle?: {
    borderRadius?: string;
    marginRight?: string;
  };
  trailColor?: string;
  trailWidth?: number;
  text?: {
    style: {
      color: string;
      whiteSpace?: string;
      fontSize?: string;
    };
    value?: string;
    autoStyleContainer?: boolean;
  };
};
