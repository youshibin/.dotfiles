# ZDOTDIR points here, so zsh never reads ~/.zshenv on its own.
# Source it so every zsh (including tool shells that inherit ZDOTDIR)
# gets the same PATH and exports.
[[ -r "$HOME/.zshenv" ]] && source "$HOME/.zshenv"

