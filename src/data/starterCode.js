export const starterCode = `<!doctype html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #faf9ff; color: #29263d; }
      .card { text-align: center; padding: 32px; }
      .spark { color: #765ce8; font-size: 32px; }
      h1 { margin: 12px 0 8px; font-size: 28px; }
      p { color: #88869a; font-size: 14px; }
      button { padding: 10px 16px; border: 0; border-radius: 7px; background: #725be7; color: white; cursor: pointer; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="spark">✳</div>
      <h1>Hello, world!</h1>
      <p>Your next idea starts right here.</p>
      <button onclick="this.textContent = 'You did it! ✨'">Click me</button>
    </div>
  </body>
</html>`;
