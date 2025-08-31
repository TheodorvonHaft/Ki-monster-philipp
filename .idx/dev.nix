{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"
  # Use https://search.nixos.org/package find packages
  packages = [
    pkgs.numbat
    pkgs.beautiful4soup
    pkgs.nodejs_20
    pkgs.vips
    pkgs.postgresql
    pkgs.imagemagick
  ];
  env = {
    LC_ALL = "de_DE.UTF-8";
    LANG = "de_DE.UTF-8";
    GOOGLE_APPLICATION_CREDENTIALS = "/path/to/your/service-account-key.json";
  };
  # Add and configure services
  services.postgresql = {
    enable = true;
    initialDatabases = [{
      name = "postgres";
    }];
    socketDir = "/tmp"; # Explicitly set the socket directory
  };
  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "dbaeumer.vscode-eslint",
      "cweijan.vscode-postgresql-client2"
    ];
    # Enable previews
    previews = {
      enable = true;
      previews = {
        web = {
          # Example: run "npm run dev" with PORT set to IDX's defined port for previews,
          # and show it in IDX's web preview panel
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # Example: install JS dependencies from NPM
        npm-install = "npm install";
      };
      # Runs when the workspace is (re)started
      onStart = {
        # Example: start a background task to watch and re-build backend code
        dev-server = "npm run dev";
      };
    };
  };
  nixpkgs.config.glibcLocales = [ "de_DE.UTF-8" "en_US.UTF-8" ];
}
