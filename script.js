$(function () {
  // 1) Make task cards draggable
  $(".card").draggable({
    containment: ".board",      // stay within the board
    revert: "invalid",          // snap back if dropped outside a valid zone
    start: function () {
      $(this).css("z-index", 9999); // keep on top while dragging
    },
    stop: function () {
      $(this).css("z-index", "");
    },
    stack: ".card"              // keep dragged card above other cards
  });

  // 2) Make columns droppable (accept only .card)
  $(".dropzone").droppable({
    accept: ".card",
    tolerance: "pointer",
    classes: {
      "ui-droppable-active": "over"
    },
    over: function () {
      $(this).addClass("over");
    },
    out: function () {
      $(this).removeClass("over");
    },
    drop: function (event, ui) {
      const $zone = $(this);
      $zone.removeClass("over");

      // Append the dragged card into the new column
      const $card = ui.draggable;
      $card.detach().css({ top: 0, left: 0 }).appendTo($zone);

      // Optional: little feedback
      $card.effect("highlight", { color: "#22d3ee" }, 400);
    }
  });

  // 3) “Reset Board” button
  const $todo = $("#todo");
  const $done = $("#done");
  const initialTodo = $todo.html();
  const initialDone = $done.html();

  $("#reset").on("click", function () {
    $todo.html(initialTodo);
    $done.html(initialDone);

    // Re-bind draggable to the new elements after resetting
    $(".card").draggable({
      containment: ".board",
      revert: "invalid",
      stack: ".card"
    });
  });
});
