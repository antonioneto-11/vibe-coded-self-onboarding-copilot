export default class CellRenderer {
  eGui: HTMLElement;

  constructor() {
    this.eGui = document.createElement('div');
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  init(params: any) {
    const {svelteComponent, svelteComponentProps} = params;

    new svelteComponent({
      target: this.eGui,
      props: svelteComponentProps,
    });
  }

  getGui() {
    return this.eGui;
  }

  refresh() {
    return false;
  }
}
