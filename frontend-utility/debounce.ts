interface DebounceParams {
  value?: string;
  function?: Function;
  duration?: number;
}

const debounce = (_node: Node, params: DebounceParams) => {
  let timer: number | NodeJS.Timeout;

  return {
    update() {
      clearTimeout(timer);
      timer = setTimeout(params.function, params.duration);
    },
    destroy() {
      clearTimeout(timer);
    },
  };
};

export default debounce;
