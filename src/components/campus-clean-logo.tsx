import type { SVGProps } from 'react';

export function CampusCleanLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
        <path d="M14 28C14 28 24.5 19.4317 24.5 12.25C24.5 5.06832 19.9317 0 14 0C8.06832 0 3.5 5.06832 3.5 12.25C3.5 19.4317 14 28Z" fill="hsl(var(--primary))"/>
        <path d="M10.0312 14.2812L12.9688 17.2188L19.4688 10.7188" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
