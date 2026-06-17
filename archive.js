const stories = document.querySelectorAll(".archive-story");

stories.forEach((story) => {

    story.addEventListener("mouseenter", () => {

        stories.forEach((item) => {
            item.classList.remove("active");
        });

        story.classList.add("active");

    });

});