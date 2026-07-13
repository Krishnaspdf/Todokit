const getStartedBtn = document.getElementById("get-started");

getStartedBtn.addEventListener("click", () => {
    document.getElementById("tools").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});