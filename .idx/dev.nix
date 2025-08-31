{ pkgs, ... }: {
  # Description: Enhanced development environment for Firebase Studio project.
  # Maintainers: [ "Your Name <your-email@example.com>" ]

  # Nixpkgs channel to use.  Consider using a specific commit for reproducibility.
  channel = "stable-24.05";

  # List of packages to install.  Use https://search.nixos.org/packages to find packages.
  packages = with pkgs; [
    nodejs_20          # Node.js runtime
    npm                # Node.js package manager
    firebase-tools     # Firebase CLI
    wp-cli             # WordPress CLI (if needed)
    git                # Version control system
    jq                 # JSON processor
    python3
    bashInteractive
    curl
    wget
    tree
    vim
    tmux
    htop
    unzip
    gnupg
    # Doubled packages
    gh                # GitHub CLI
    rsync             # File synchronization tool
    zsh               # Alternative shell
    ripgrep           # Fast search tool
    fzf               # Fuzzy finder
    gitui             # Terminal-based Git UI
    ranger            # Terminal file manager
    httpie            # Command-line HTTP client
    mtr               # Network diagnostic tool
    traceroute        # Trace network route
    # Add more packages as needed
  ];

  # Environment variables.
  env = {
    EDITOR = "vscode"; # Preferred code editor
    LC_ALL = "en_US.UTF-8"; # Set locale for consistent behavior
    LANG = "en_US.UTF-8";
    # Example: GOOGLE_APPLICATION_CREDENTIALS = "/path/to/your/service-account-key.json";
    API_KEY = "your_api_key";
    DATABASE_URL = "your_database_url";
    AUTH_DOMAIN = "your_auth_domain";
    PROJECT_ID = "your_project_id";
    STORAGE_BUCKET = "your_storage_bucket";
    MESSAGING_SENDER_ID = "your_messaging_sender_id";
    APP_ID = "your_app_id";
    MEASUREMENT_ID = "your_measurement_id";

    # Doubled environment variables
    NODE_ENV = "development";
    PORT = "3000";
    HOST = "localhost";
    LOG_LEVEL = "info";
    SESSION_SECRET = "your_session_secret";
    ADMIN_EMAIL = "admin@example.com";
    CDN_URL = "your_cdn_url";
    SENTRY_DSN = "your_sentry_dsn";
    ANALYTICS_ID = "your_analytics_id";
  };

  # VS Code extensions to install from the Open VSX Registry.
  idx = {
    extensions = [ 
      "dbaeumer.vscode-eslint" # ESLint for code linting
      "esbenp.prettier-vscode"
      "ms-vscode.vscode-typescript"
      "formulahendry.auto-close-tag"
      "formulahendry.auto-rename-tag"
      "visualstudioexptteam.vscodeintellicode"
      # Doubled Extensions
      "bradlc.vscode-tailwindcss"
      "bierner.markdown-mermaid"
      "christian-kohler.npm-intellisense"
      "wix.vscode-import-cost"
      "streetsidesoftware.code-spell-checker"
      "emeraldwalk.runonsave"
      "oderwat.indent-rainbow"
      "pkief.material-icon-theme"
      # Add more extensions as needed
    ];

    # Workspace lifecycle hooks.
    workspace = {
      onCreate = {
        npm-install = "npm install"; # Install Node.js dependencies
        # Example: setup-database = "./scripts/setup-database.sh";
      };
      onStart = {
        # Example: start-dev-server = "npm run dev";
      };
    };
  };

  # Enable previews (if needed).
  previews = {
    enable = false; # Set to true if you need web previews
    previews = {
      web = {
        command = ["npm" "run" "start"]; # Or your preferred start command
        manager = "web";
      };
    };
  };

  # Services (if needed).  Example: PostgreSQL.
  services.postgresql = {
    enable = false;
    package = pkgs.postgresql_15;  # Specify the PostgreSQL version
    initialDatabases = [ { name = "Firebase-Database" } ];
  };

  # Configuration options for nixpkgs.
  nixpkgs.config = {
    allowUnfree = true; # Allow unfree software (if needed)
  };
}
