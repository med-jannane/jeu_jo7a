// Simulation du Data SDK pour tests locaux
window.dataSdk = {
  data: [],
  handler: null,
  
  async init(handler) {
    this.handler = handler;
    const saved = localStorage.getItem('gameData');
    if (saved) {
      this.data = JSON.parse(saved);
    }
    handler.onDataChanged(this.data);
    return { isOk: true };
  },
  
  async create(record) {
    const newRecord = { ...record, __backendId: Date.now().toString() };
    this.data.push(newRecord);
    localStorage.setItem('gameData', JSON.stringify(this.data));
    if (this.handler) {
      this.handler.onDataChanged(this.data);
    }
    return { isOk: true };
  },
  
  async update(record) {
    const index = this.data.findIndex(r => r.__backendId === record.__backendId);
    if (index !== -1) {
      this.data[index] = record;
      localStorage.setItem('gameData', JSON.stringify(this.data));
      if (this.handler) {
        this.handler.onDataChanged(this.data);
      }
    }
    return { isOk: true };
  },
  
  async delete(record) {
    this.data = this.data.filter(r => r.__backendId !== record.__backendId);
    localStorage.setItem('gameData', JSON.stringify(this.data));
    if (this.handler) {
      this.handler.onDataChanged(this.data);
    }
    return { isOk: true };
  }
};