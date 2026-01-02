// This file adds type definitions for ion-icon web component
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ion-icon': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          name: string;
          size?: string;
        },
        HTMLElement
      >;
    }
  }
}

export {};
