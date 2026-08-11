```javascript
"use strict";


/* =========================================================
   MOTU'S BIRTHDAY WEBSITE
   Final Birthday Wish ❤️
========================================================= */


/* =========================================================
   WAIT UNTIL THE PAGE IS READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =================================================
           CONTINUE BUTTON
        ================================================== */

        const continueButton =
            document.getElementById(
                "continueButton"
            );


        if (continueButton) {

            continueButton.addEventListener(
                "click",
                function () {

                    createHeartExplosion();

                    const letterSection =
                        document.getElementById(
                            "letter"
                        );

                    if (letterSection) {

                        letterSection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }
            );

        }



        /* =================================================
           ENVELOPES
        ================================================== */

        const envelopes =
            document.querySelectorAll(
                ".envelope"
            );


        envelopes.forEach(
            function (envelope) {

                envelope.addEventListener(
                    "click",
                    function () {

                        const number =
                            envelope.dataset.envelope;

                        openEnvelope(number);

                    }
                );

            }
        );



        /* =================================================
           MAGIC TOOLS
        ================================================== */

        const magicTools =
            document.querySelectorAll(
                ".magic-tool"
            );


        magicTools.forEach(
            function (tool) {

                tool.addEventListener(
                    "click",
                    function () {

                        const toolName =
                            tool.dataset.tool;

                        useMagicTool(toolName);

                    }
                );

            }
        );



        /* =================================================
           MODAL BUTTONS
        ================================================== */

        const closeModalButton =
            document.getElementById(
                "closeModal"
            );


        const modalButton =
            document.getElementById(
                "modalButton"
            );


        if (closeModalButton) {

            closeModalButton.addEventListener(
                "click",
                closeModal
            );

        }


        if (modalButton) {

            modalButton.addEventListener(
                "click",
                closeModal
            );

        }



        /* =================================================
           CLOSE MODAL WHEN CLICKING BACKGROUND
        ================================================== */

        const modal =
            document.getElementById(
                "messageModal"
            );


        if (modal) {

            modal.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target === modal
                    ) {

                        closeModal();

                    }

                }
            );

        }



        /* =================================================
           ESCAPE KEY
        ================================================== */

        document.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Escape"
                ) {

                    closeModal();

                }

            }
        );



        /* =================================================
           LITTLE HEART ON PAGE CLICK
        ================================================== */

        document.addEventListener(
            "click",
            function (event) {

                if (
                    event.target.closest(
                        "button"
                    )
                ) {

                    return;

                }

                createLittleHeart(
                    event.clientX,
                    event.clientY
                );

            }
        );



        /* =================================================
           CONSOLE EASTER EGG
        ================================================== */

        console.log(
            "%c❤️ Hello Motu ❤️",
            "font-size:30px;color:#e94e83;font-weight:bold;"
        );

        console.log(
            "%cThis little website was made especially for you.",
            "font-size:16px;color:#b83268;"
        );

        console.log(
            "%cHappy Birthday, Jaan. ❤️",
            "font-size:20px;color:#d13d70;font-weight:bold;"
        );

    }
);


/* =========================================================
   HEART EXPLOSION
========================================================= */

function createHeartExplosion() {

    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💘",
        "💝",
        "💓",
        "✨",
        "🌸"
    ];


    for (
        let i = 0;
        i < 45;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.position =
            "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.zIndex =
            "20000";

        heart.style.pointerEvents =
            "none";

        heart.style.fontSize =
            (
                Math.random() * 25 + 15
            ) + "px";


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            Math.random() *
            400 + 100;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        const animation =
            heart.animate(
                [
                    {
                        transform:
                            "translate(-50%, -50%) scale(0)",

                        opacity: 1
                    },

                    {
                        transform:
                            "translate(" +
                            "calc(-50% + " +
                            x +
                            "px), " +
                            "calc(-50% + " +
                            y +
                            "px)) " +
                            "scale(1.4)",

                        opacity: 0
                    }
                ],
                {
                    duration:
                        Math.random() *
                        1000 +
                        900,

                    easing:
                        "cubic-bezier(.17,.67,.3,1)"
                }
            );


        document.body.appendChild(
            heart
        );


        animation.onfinish =
            function () {

                heart.remove();

            };

    }

}


/* =========================================================
   SMALL CLICK HEART
========================================================= */

function createLittleHeart(
    x,
    y
) {

    const heart =
        document.createElement(
            "div"
        );


    heart.textContent = "💗";


    heart.style.position =
        "fixed";

    heart.style.left =
        x + "px";

    heart.style.top =
        y + "px";

    heart.style.zIndex =
        "20000";

    heart.style.pointerEvents =
        "none";


    const animation =
        heart.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0.5)",

                    opacity: 1
                },

                {
                    transform:
                        "translate(-50%, -120px) scale(1.5)",

                    opacity: 0
                }
            ],
            {
                duration: 900,

                easing: "ease-out"
            }
        );


    document.body.appendChild(
        heart
    );


    animation.onfinish =
        function () {

            heart.remove();

        };

}


/* =========================================================
   SECRET ENVELOPES
========================================================= */

const envelopeMessages = {

    "1": {

        emoji: "💌",

        title: "Secret #1",

        message:
            "If you ever wonder whether someone is thinking about you... the answer is probably yes. And if it's me, the answer is DEFINITELY yes. ❤️"

    },


    "2": {

        emoji: "💗",

        title: "Secret #2",

        message:
            "You don't need to be productive today. You don't need to do anything impressive. Your only job today is to rest, recover and let yourself be loved. 🌷"

    },


    "3": {

        emoji: "💝",

        title: "Secret #3",

        message:
            "Dear Jaan, this fracture may have temporarily slowed your steps, but it cannot slow your dreams. You will get back on your feet, and when you do, there will be so many beautiful days waiting for you. 🦋❤️"

    }

};


/* =========================================================
   OPEN ENVELOPE
========================================================= */

function openEnvelope(
    number
) {

    const data =
        envelopeMessages[number];


    if (!data) {

        return;

    }


    const emoji =
        document.getElementById(
            "modalEmoji"
        );


    const title =
        document.getElementById(
            "modalTitle"
        );


    const message =
        document.getElementById(
            "modalMessage"
        );


    const modal =
        document.getElementById(
            "messageModal"
        );


    if (
        !emoji ||
        !title ||
        !message ||
        !modal
    ) {

        return;

    }


    emoji.textContent =
        data.emoji;


    title.textContent =
        data.title;


    message.textContent =
        data.message;


    modal.classList.add(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    createHeartExplosion();

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

    const modal =
        document.getElementById(
            "messageModal"
        );


    if (!modal) {

        return;

    }


    modal.classList.remove(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );

}


/* =========================================================
   MAGIC TOOLBOX
========================================================= */

const magicTools = {

    hug: {

        emoji: "🤗",

        message:
            "INFINITE HUG ACTIVATED! 🤗❤️ Wrap yourself in the softest blanket and imagine the biggest, warmest hug ever."

    },


    smile: {

        emoji: "😊",

        message:
            "SMILE GENERATOR ACTIVATED! Motu is officially too cute to be allowed to be sad for more than five minutes. 😌💗"

    },


    strength: {

        emoji: "⚡",

        message:
            "STRENGTH POTION ACTIVATED! ⚡ You are allowed to heal slowly. You are allowed to rest. You are allowed to have difficult days. Keep going, beautiful. 🌷"

    },


    love: {

        emoji: "❤️",

        message:
            "LOVE BOOSTER ACTIVATED! 1000000% ❤️ Side effects include random smiles, warm feelings and remembering that someone cares about you enormously."

    }

};


/* =========================================================
   USE MAGIC TOOL
========================================================= */

function useMagicTool(
    toolName
) {

    const tool =
        magicTools[toolName];


    if (!tool) {

        return;

    }


    showMagicMessage(
        tool.emoji,
        tool.message
    );


    createHeartExplosion();

}


/* =========================================================
   MAGIC TOAST
========================================================= */

let toastTimeout = null;


function showMagicMessage(
    emoji,
    message
) {

    const toast =
        document.getElementById(
            "magicMessage"
        );


    const emojiElement =
        document.getElementById(
            "magicEmoji"
        );


    const textElement =
        document.getElementById(
            "magicText"
        );


    if (
        !toast ||
        !emojiElement ||
        !textElement
    ) {

        return;

    }


    emojiElement.textContent =
        emoji;


    textElement.textContent =
        message;


    toast.classList.add(
        "active"
    );


    if (toastTimeout) {

        clearTimeout(
            toastTimeout
        );

    }


    toastTimeout =
        setTimeout(
            function () {

                toast.classList.remove(
                    "active"
                );

            },
            6000
        );

}
```
