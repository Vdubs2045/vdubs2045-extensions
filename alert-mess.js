(function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error('This extension must be run unsandboxed to access browser alerts!');
    }

    const originalAlert = window.alert.bind(window);

    class AlertMessExtension {
        getInfo() {
            const iconURL = 'https://file.garden/ZOfJSXxLnEcyOIoi/Alert%20Mess%20ICON.png';

            return {
                id: 'alertMesserExt',
                name: 'Alert Mess',
                color1: '#e63946',
                color2: '#b51725',
                menuIconURI: iconURL,
                blockIconURI: iconURL,
                blocks: [
                    {
                        opcode: 'showAlert',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'trigger real alert [TEXT]',
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'Hello!'
                            }
                        }
                    },
                    {
                        opcode: 'showConfirm',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: 'confirm box [TEXT]',
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'Are you sure?'
                            }
                        }
                    },
                    {
                        opcode: 'showPrompt',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'prompt box [TEXT] default [DEF]',
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'Enter text:'
                            },
                            DEF: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: ''
                            }
                        }
                    },
                    '---',
                    {
                        opcode: 'hijackAlert',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'hijack real alerts to always say [NEWTEXT]',
                        arguments: {
                            NEWTEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: 'You got hacked!'
                            }
                        }
                    },
                    {
                        opcode: 'blockAlerts',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'disable all real alerts'
                    },
                    {
                        opcode: 'restoreAlerts',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'restore normal alerts'
                    }
                ]
            };
        }

        showAlert(args) {
            window.alert(Scratch.Cast.toString(args.TEXT));
        }

        showConfirm(args) {
            return window.confirm(Scratch.Cast.toString(args.TEXT));
        }

        showPrompt(args) {
            const res = window.prompt(
                Scratch.Cast.toString(args.TEXT),
                Scratch.Cast.toString(args.DEF)
            );
            return res === null ? '' : res;
        }

        hijackAlert(args) {
            const overrideMsg = Scratch.Cast.toString(args.NEWTEXT);
            window.alert = function() {
                originalAlert(overrideMsg);
            };
        }

        blockAlerts() {
            window.alert = function() {
                console.log('Blocked a browser alert!');
            };
        }

        restoreAlerts() {
            window.alert = originalAlert;
        }
    }

    Scratch.extensions.register(new AlertMessExtension());
})(Scratch);
