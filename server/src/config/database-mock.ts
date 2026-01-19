// Mock Database - In-Memory Storage for Development
// Provides a fully functional mock MongoDB replacement for testing without external DB

interface MockDocument {
  _id: string;
  [key: string]: any;
}

interface MockCollection {
  data: MockDocument[];
}

class MockDatabase {
  private collections: Map<string, MockCollection> = new Map();

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private getCollection(name: string): MockCollection {
    if (!this.collections.has(name)) {
      this.collections.set(name, { data: [] });
    }
    return this.collections.get(name)!;
  }

  async createDocument(collection: string, data: any): Promise<any> {
    const col = this.getCollection(collection);
    const doc = { ...data, _id: this.generateId(), createdAt: new Date(), updatedAt: new Date() };
    
    // Check for unique constraint (email fields)
    if (data.email && col.data.some(d => d.email === data.email)) {
      const error = new Error('Duplicate key error');
      (error as any).code = 11000;
      throw error;
    }
    
    col.data.push(doc);
    return doc;
  }

  async findOne(collection: string, query: any): Promise<any | null> {
    const col = this.getCollection(collection);
    for (const doc of col.data) {
      let matches = true;
      for (const [key, value] of Object.entries(query)) {
        if (key === '$lte') continue;
        if (doc[key] !== value) {
          matches = false;
          break;
        }
      }
      if (matches) return doc;
    }
    return null;
  }

  async findById(collection: string, id: string): Promise<any | null> {
    const col = this.getCollection(collection);
    return col.data.find(d => d._id === id) || null;
  }

  async findAll(collection: string, query: any = {}): Promise<any[]> {
    const col = this.getCollection(collection);
    if (Object.keys(query).length === 0) return col.data;
    
    return col.data.filter(doc => {
      for (const [key, value] of Object.entries(query)) {
        if (doc[key] !== value) return false;
      }
      return true;
    });
  }

  async updateOne(collection: string, query: any, update: any): Promise<any> {
    const col = this.getCollection(collection);
    const index = col.data.findIndex(d => d._id === (query._id || query.id));
    if (index !== -1) {
      col.data[index] = { ...col.data[index], ...update, updatedAt: new Date() };
      return col.data[index];
    }
    return null;
  }

  async deleteOne(collection: string, query: any): Promise<boolean> {
    const col = this.getCollection(collection);
    const index = col.data.findIndex(d => d._id === query._id);
    if (index !== -1) {
      col.data.splice(index, 1);
      return true;
    }
    return false;
  }

  async countDocuments(collection: string, query: any = {}): Promise<number> {
    const col = this.getCollection(collection);
    if (Object.keys(query).length === 0) return col.data.length;
    
    return col.data.filter(doc => {
      if (query.createdAt && query.createdAt.$lte) {
        return doc.createdAt <= query.createdAt.$lte;
      }
      for (const [key, value] of Object.entries(query)) {
        if (doc[key] !== value) return false;
      }
      return true;
    }).length;
  }

  async clear(): Promise<void> {
    this.collections.clear();
  }
}

export const mockDb = new MockDatabase();

// Mock Mongoose Connection
export const mockMongooseConnect = async () => {
  console.log('✅ Mock Database Connected (In-Memory Storage)');
  
  return {
    connection: {
      host: 'mock://in-memory',
      close: async () => {
        console.log('Mock database disconnected');
      }
    }
  };
};
