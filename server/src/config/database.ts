import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trevixa';
    
    console.log('🔄 Connecting to MongoDB...');
    console.log(`📍 URI: ${mongoURI.substring(0, 50)}...`);
    
    const conn = await mongoose.connect(mongoURI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority',
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close();
        console.log('✅ MongoDB connection closed');
        process.exit(0);
      } catch (error) {
        console.error('Error closing connection:', error);
        process.exit(1);
      }
    });

  } catch (error: any) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    console.log('\n💡 MongoDB Connection Troubleshooting:');
    console.log('   1. If using MongoDB Atlas: Update MONGODB_URI in .env with your connection string');
    console.log('   2. If using local MongoDB: Make sure MongoDB service is running');
    console.log('   3. Connection string should look like:');
    console.log('      - Atlas: mongodb+srv://user:pass@cluster.mongodb.net/dbname');
    console.log('      - Local: mongodb://localhost:27017/trevixa\n');
    
    // Don't exit - allow graceful degradation or retry
    setTimeout(() => {
      console.log('🔄 Retrying connection in 5 seconds...\n');
      connectDB();
    }, 5000);
  }
};
