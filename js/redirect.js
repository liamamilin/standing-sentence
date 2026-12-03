(function () {
  var map = {
    "stage-1.html": "stage.html#stand",
    "stage-2.html": "stage.html#places",
    "stage-3.html": "stage.html#jobs",
    "stage-4.html": "stage.html#uses"
  };
  var file = location.pathname.split("/").pop();
  if (map[file]) location.replace(map[file]);
})();
