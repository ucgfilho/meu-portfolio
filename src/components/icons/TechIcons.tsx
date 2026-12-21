import type { SVGProps } from "react";

export type BrandIconProps = SVGProps<SVGSVGElement> & {
  color?: string;
};

const iconProps = (props: BrandIconProps) => {
  const { color, style, ...rest } = props;
  return {
    viewBox: "0 0 24 24",
    width: "1em",
    height: "1em",
    fill: "currentColor",
    style: color ? { color, ...style } : style,
    ...rest,
  };
};

export const AspNetCoreIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm6.93 9h-3.17a14.4 14.4 0 0 0-1.22-5.1A8.03 8.03 0 0 1 18.93 11ZM12 4.04A12.4 12.4 0 0 1 13.74 11h-3.48A12.4 12.4 0 0 1 12 4.04ZM4.26 14a8.1 8.1 0 0 1 0-4h2.98a16.3 16.3 0 0 0 0 4Zm.81 2h2.47a14.4 14.4 0 0 0 1.22 4.9A8.03 8.03 0 0 1 5.07 16Zm2.47-8H5.07a8.03 8.03 0 0 1 3.69-4.9A14.4 14.4 0 0 0 7.54 8ZM12 19.96A12.4 12.4 0 0 1 10.26 13h3.48A12.4 12.4 0 0 1 12 19.96ZM14.54 19.9a14.4 14.4 0 0 0 1.22-4.9h3.17a8.03 8.03 0 0 1-4.39 4.9Z" />
  </svg>
);

export const EntityFrameworkIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M5 3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm11 0a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-3ZM7 10v2.5a1.5 1.5 0 0 0 1.5 1.5H11v2h2v-2h2.5a1.5 1.5 0 0 0 1.5-1.5V10h-2v2H9v-2H7Zm-1 6c-1.66 0-3 .9-3 2v2c0 1.1 1.34 2 3 2h12c1.66 0 3-.9 3-2v-2c0-1.1-1.34-2-3-2H6Zm0 2h12v2H6v-2Z" />
  </svg>
);

export const AwsLambdaIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M4 3h5.1l5.7 13.8L17.4 18H20v3h-4.4l-4-9.5L7.4 21H4l6.2-13.2L8.4 6H4V3Z" />
  </svg>
);

export const AwsS3Icon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M12 2C7.58 2 4 3.34 4 5v2c0 1.66 3.58 3 8 3s8-1.34 8-3V5c0-1.66-3.58-3-8-3Zm0 2c3.31 0 6 .76 6 1.5S15.31 7 12 7 6 6.24 6 5.5 8.69 4 12 4ZM4.5 9.5 6.4 20c.2 1.1 2.63 2 5.6 2s5.4-.9 5.6-2l1.9-10.5c-1.85 1-4.53 1.5-7.5 1.5s-5.65-.5-7.5-1.5Z" />
  </svg>
);

export const AwsSqsIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M3 5h5v5H3V5Zm7 0h4v5h-4V5Zm6 0h5v5h-5V5ZM3 14h5v5H3v-5Zm7 2.5L13.5 13v2.2H21v2.6h-7.5V20L10 16.5Z" />
  </svg>
);

export const AllureIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M12 2a10 10 0 0 1 9.54 7l-3.04.97A6.8 6.8 0 0 0 12 5.2V2Zm9.95 9.1A10 10 0 0 1 13.9 21.8l-.62-3.14a6.8 6.8 0 0 0 5.49-7.17l3.18-.39ZM10.1 21.8A10 10 0 0 1 9.95 2.2l.64 3.14a6.8 6.8 0 0 0 .14 13.32l-.63 3.14ZM12 8.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Z" />
  </svg>
);

export const XrayIcon = (props: BrandIconProps) => (
  <svg {...iconProps(props)}>
    <path d="M3.5 4h4.4l4.1 5.6L16.1 4h4.4l-6.3 8 6.5 8h-4.4L12 14.1 7.7 20H3.3l6.5-8-6.3-8Z" />
  </svg>
);
