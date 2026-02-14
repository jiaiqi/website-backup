module.exports = {
  apps: [{
    name: 'nest-app',
    script: 'dist/main.js',
    instances: 'max',  // 根据 CPU 核心数启动多个实例
    autorestart: true,
    restart_delay: 3000,
    max_restarts: 5,
    watch: false,
    max_memory_restart: '1G',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    env: {
      NODE_ENV: 'production',
      PORT: 8080
    }
  }]
};