# Contributing to Scowport

Thank you for considering contributing to Scowport! There are many ways that you can help, some of which are outlined below.

## Report bugs and issues or request features

If you find a problem with Scowport, or if you think of a valuable feature you would like implemented, open a new issue on GitHub and describe it for us.

If you find a security vulnerability, do NOT open an issue. Please instead use the [GitHub security disclosure](https://github.com/Neriderc/scowport/security) functionality. Also see [SECURITY.md](./SECURITY.md).

## Translate Scowport



## Contributing code

Please note this project is [AGPLv3 licenced](https://www.gnu.org/licenses/agpl.html), and all contributions are under the same licence. Please ensure all work is your own.

If you're new to contributing, see [this tutorial](https://github.com/firstcontributions/first-contributions) on contributing to projects on GitHub.

Check out the [Issues](https://github.com/Neriderc/scowport/issues) for things that need attention.

The `/dev` directory contains a compose file for development. This includes the Shlink UI container. To prevent docker mounting issues, we need to create the Shlink servers file first:

```
mkdir shlink && touch shlink/servers.json
```

### Pull requests

Please target any pull requests to the `main` branch. 

### Setting up dev environment

Start by cloning the repo. Go to the folder you want to put it inside then:

`git clone https://github.com/Neriderc/scowport.git`

Go into the scowport directory and...