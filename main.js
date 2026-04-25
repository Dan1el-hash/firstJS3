function checkNumber() {
    const value = Number(document.getElementById('num').value);

    if (value > 100) {
      document.getElementById('output').textContent = value;
    } else {
      console.log(value);
    }
  }
   
