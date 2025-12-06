#!/usr/bin/env python3
"""
Onyx AI Platform - Development Server Launcher
This script helps run the Onyx AI platform on localhost for testing.
Designed for Git for Windows CLI environment.
"""

import subprocess
import sys
import os
import time
from pathlib import Path


def print_banner():
    """Display the Onyx AI banner."""
    banner = """
    ╔═══════════════════════════════════════════════╗
    ║                                               ║
    ║            🌌 ONYX AI PLATFORM 🌌            ║
    ║         Development Server Launcher           ║
    ║                                               ║
    ╚═══════════════════════════════════════════════╝
    """
    print(banner)


def check_command(command):
    """Check if a command is available in the system PATH."""
    try:
        subprocess.run(
            [command, "--version"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            check=True,
            shell=True  # Required on Windows to resolve .cmd and .bat files
        )
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False


def check_dependencies():
    """Check if required dependencies are installed."""
    print("\n🔍 Checking dependencies...")
    
    missing = []
    
    if not check_command("node"):
        missing.append("Node.js (>=18.17.0)")
    else:
        print("  ✓ Node.js is installed")
    
    if not check_command("npm"):
        missing.append("npm")
    else:
        print("  ✓ npm is installed")
    
    if missing:
        print("\n❌ Missing dependencies:")
        for dep in missing:
            print(f"  - {dep}")
        print("\nPlease install the missing dependencies and try again.")
        print("Download Node.js from: https://nodejs.org/")
        return False
    
    return True


def check_env_file():
    """Check if .env file exists, if not create from .env.example."""
    env_file = Path(".env")
    env_example = Path(".env.example")
    
    if not env_file.exists() and env_example.exists():
        print("\n📝 Creating .env file from .env.example...")
        env_example.read_text(encoding='utf-8')
        env_file.write_text(env_example.read_text(encoding='utf-8'), encoding='utf-8')
        print("  ✓ .env file created")
        print("\n⚠️  IMPORTANT: Please update the .env file with your actual configuration values!")
        print("  - Database URL")
        print("  - JWT secrets")
        print("  - AI API keys (OpenAI/Anthropic)")
        print("")


def install_dependencies():
    """Install npm dependencies if node_modules doesn't exist."""
    if not Path("node_modules").exists():
        print("\n📦 Installing dependencies (this may take a few minutes)...")
        try:
            subprocess.run(
                ["npm", "install"],
                check=True,
                shell=True
            )
            print("  ✓ Dependencies installed successfully")
        except subprocess.CalledProcessError as e:
            print(f"  ❌ Failed to install dependencies: {e}")
            return False
    else:
        print("\n✓ Dependencies already installed")
    
    return True


def setup_database():
    """Prompt user to setup database if needed."""
    print("\n🗄️  Database Setup")
    print("  Before running the platform, ensure your database is ready:")
    print("  1. Have PostgreSQL running")
    print("  2. Update DATABASE_URL in .env file")
    print("")
    
    response = input("  Would you like to run database migrations now? (y/n): ").strip().lower()
    
    if response == 'y':
        print("\n  Running database migrations...")
        try:
            subprocess.run(
                ["npm", "run", "db:migrate"],
                check=True,
                shell=True
            )
            print("  ✓ Database migrated successfully")
            
            seed_response = input("\n  Would you like to seed the database with sample data? (y/n): ").strip().lower()
            if seed_response == 'y':
                subprocess.run(
                    ["npm", "run", "db:seed"],
                    check=True,
                    shell=True
                )
                print("  ✓ Database seeded successfully")
        except subprocess.CalledProcessError as e:
            print(f"  ⚠️  Database setup encountered an error: {e}")
            print("  You may need to configure your database connection in .env first")


def start_dev_servers():
    """Start the development servers."""
    print("\n🚀 Starting Onyx AI development servers...")
    print("  - Frontend: http://localhost:3000")
    print("  - Backend API: http://localhost:4000")
    print("\n  Press Ctrl+C to stop the servers\n")
    print("─" * 60)
    
    try:
        # Run the dev command which starts both frontend and backend concurrently
        subprocess.run(
            ["npm", "run", "dev"],
            check=True,
            shell=True
        )
    except KeyboardInterrupt:
        print("\n\n🛑 Shutting down servers...")
        print("  Thank you for using Onyx AI!")
    except subprocess.CalledProcessError as e:
        print(f"\n❌ Error starting servers: {e}")
        print("\nTroubleshooting tips:")
        print("  1. Ensure all dependencies are installed: npm install")
        print("  2. Check that ports 3000 and 4000 are available")
        print("  3. Verify your .env configuration")
        print("  4. Check that the database is running and accessible")


def main():
    """Main entry point for the launcher."""
    print_banner()
    
    # Change to script directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Check system dependencies
    if not check_dependencies():
        sys.exit(1)
    
    # Check and create .env file
    check_env_file()
    
    # Install npm dependencies
    if not install_dependencies():
        sys.exit(1)
    
    # Offer database setup
    setup_database()
    
    # Start development servers
    start_dev_servers()


if __name__ == "__main__":
    main()
