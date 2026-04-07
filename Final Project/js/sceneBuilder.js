$(function () {
    $(".piece").draggable({
        containment: "#scene"
    });

    $("#reset").on("click", function () {
        $(".piece").each(function () {
            $(this).css({
                left: $(this).data("startLeft") + "px",
                top: $(this).data("startTop") + "px"
            });
        });
    });
});