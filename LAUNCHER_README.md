# 🚀 Onyx AI - Quick Start with main.py

## Using the Python Launcher

The `main.py` script provides an easy way to run the Onyx AI platform locally for testing, especially useful in Git for Windows CLI.

### Prerequisites

Before running the launcher, ensure you have:

1. **Python 3.x** installed
2. **Node.js** (>= 18.17.0) installed
3. **PostgreSQL** database running (optional for initial frontend testing)

### Quick Start

Simply run:

```bash
python main.py
```

### What the Launcher Does

The `main.py` script will automatically:

1. ✅ Check if Node.js and npm are installed
2. 📝 Create a `.env` file from `.env.example` (if needed)
3. 📦 Install npm dependencies (if not already installed)
4. 🗄️ Offer to run database migrations and seeding
5. 🚀 Start both frontend and backend development servers

### After Starting

Once running, you can access:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000

### Stopping the Servers

Press `Ctrl+C` in the terminal to stop all servers.

### First-Time Setup

If this is your first time running the platform:

1. Run `python main.py`
2. When prompted about `.env`, update it with your configuration:
   - Database connection string
   - JWT secrets
   - AI API keys (OpenAI or Anthropic)
3. Answer 'y' to the database migration prompt
4. Answer 'y' to seed the database with sample data

### Manual Commands (Alternative)

If you prefer to run commands manually:

```bash
# Install dependencies
npm install

# Setup database
npm run db:migrate
npm run db:seed

# Start development servers
npm run dev
```

### Troubleshooting

**Port already in use:**
- Make sure ports 3000 and 4000 are not being used by other applications
- On Windows, use `netstat -ano | findstr "3000"` to check

**Database connection errors:**
- Verify PostgreSQL is running
- Check your `DATABASE_URL` in the `.env` file
- Ensure the database exists

**Dependencies installation fails:**
- Try deleting `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Check your internet connection

**Python not found:**
- Make sure Python is added to your PATH
- Try `python3 main.py` instead
- Or use `py main.py` on Windows

### Git for Windows Users

If you're using Git Bash:

```bash
# Make the script executable (optional)
chmod +x main.py

# Run with Python
python main.py
```

### Need Help?

Check the main [README.md](README.md) for more detailed information about the project structure and architecture.
