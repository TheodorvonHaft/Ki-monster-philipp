{ pkgs ? import <nixpkgs> {} }:

let
  inherit (pkgs) stdenv;

in
stdenv.mkDerivation {
  name = "my-template";
  version = "0.1.0";
  src = ./.;

  buildPhase = "echo Building...";
  installPhase = "echo Installing...";

  meta = {
    description = "A simple Nix template";
    license = pkgs.lib.licenses.mit;
  };
}
