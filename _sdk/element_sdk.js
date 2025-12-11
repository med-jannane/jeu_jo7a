// Simulation du Element SDK pour tests locaux
window.elementSdk = {
  config: {},
  element: null,
  
  init(element) {
    this.element = element;
    this.config = { ...element.defaultConfig };
    if (element.onConfigChange) {
      element.onConfigChange(this.config);
    }
  },
  
  async setConfig(newConfig) {
    Object.assign(this.config, newConfig);
    if (this.element && this.element.onConfigChange) {
      await this.element.onConfigChange(this.config);
    }
  }
};