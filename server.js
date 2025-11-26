const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
res.writeHead(200, { "Content-Type": "text/html" });

res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Profile Page</title>

<style>
body {
margin: 0;
font-family: Arial, sans-serif;
background-color: #f5f5f5;
height: 100vh;
display: flex;
align-items: center;
justify-content: center;
}

.vm {  
      display: flex;  
      flex-direction: column;  
      gap: 20px;  
      align-items: center;  
    }  

    .box {  
      border: 4px solid green;  
      padding: 20px 50px;  
      font-size: 26px;  
      font-weight: bold;  
      color: green;  
      background-color: white;  
      box-shadow: 0 0 12px rgba(0,0,0,0.15);  
      text-align: center;  
      max-width: 800px;  
    }  
  </style>  
</head>  
<body>  
  <div class="vm">  
    <div class="box">Vevencio Jr. B. Malinao</div>  
    <div class="box">NT-4101</div>  
    <div class="box">  
      Step into places that challenge you, shine boldly, and confidently be who you are  
    </div>  
  </div>  
</body>  
</html>

`);
});

server.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});

