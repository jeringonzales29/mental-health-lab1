const response = await fetch(
  "https://api-inference.huggingface.co/models/google/flan-t5-large",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      inputs: "Give a short calming message for someone feeling stressed."
    })
  }
);

const result = await response.json();
console.log(result[0].generated_text);