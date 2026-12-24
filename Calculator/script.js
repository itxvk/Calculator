
    function func(val)
    {
      if (val == "=")
        document.getElementById('txt').value = eval(document.getElementById('txt').value);
      else
        document.getElementById("txt").value += val;
      
    }
  