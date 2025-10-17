<!DOCTYPE html>
<html>
<head>
  <title>Multiplication Function for Carol</title>
</head>
<body>
  <h2>Multiplication Function</h2>
  <script>
    function multiply(a, b) {
      if (b === undefined) {
        return "Second number is missing!";
      } else {
        return a * b;
      }
    }

    document.write(multiply(5, 3) + "<br>");
    document.write(multiply(7) + "<br>");
  </script>
</body>
</html>
