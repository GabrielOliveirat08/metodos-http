const baseURL = "https://jsonplaceholder.typicode.com/posts";

/* =======================
   GET (2 exemplos)
======================= */

// GET 1 - Buscar TODOS os posts
async function getAll() {
  const res = await fetch(baseURL);
  const data = await res.json();
  show(data);
}

// GET 2 - Buscar por ID (rota)
async function getById() {
  const id = document.getElementById("getId").value;
  const res = await fetch(`${baseURL}/${id}`);
  const data = await res.json();
  show(data);
}

// GET 3 - Query Parameter (exemplo extra)
async function getByUser() {
  const userId = document.getElementById("getUserId").value;
  const res = await fetch(`${baseURL}?userId=${userId}`);
  const data = await res.json();
  show(data);
}

/* =======================
   POST (2 exemplos)
======================= */

// POST 1 - Automático
async function postAuto() {
  const res = await fetch(baseURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Post automático",
      body: "Criado automaticamente",
      userId: 1
    })
  });

  const data = await res.json();
  show(data);
}

// POST 2 - Body manual
async function postManual() {
  try {
    const bodyText = document.getElementById("postBody").value;
    const bodyJSON = JSON.parse(bodyText);

    const res = await fetch(baseURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyJSON)
    });

    const data = await res.json();
    show(data);

  } catch {
    alert("JSON inválido!");
  }
}

/* =======================
   PUT (2 exemplos)
======================= */

// PUT 1 - Atualizar ID 1
async function putAuto() {
  const res = await fetch(`${baseURL}/1`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: 1,
      title: "Atualizado automático",
      body: "Novo conteúdo",
      userId: 1
    })
  });

  const data = await res.json();
  show(data);
}

// PUT 2 - Atualizar ID digitado
async function putManual() {
  const id = document.getElementById("putId").value;

  const res = await fetch(`${baseURL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: id,
      title: "Atualizado manual",
      body: "Alteração feita pelo usuário",
      userId: 1
    })
  });

  const data = await res.json();
  show(data);
}

/* =======================
   DELETE (2 exemplos)
======================= */

// DELETE 1 - ID 1
async function deleteAuto() {
  const res = await fetch(`${baseURL}/1`, {
    method: "DELETE"
  });

  show({ status: res.status });
}

// DELETE 2 - ID digitado
async function deleteManual() {
  const id = document.getElementById("deleteId").value;

  const res = await fetch(`${baseURL}/${id}`, {
    method: "DELETE"
  });

  show({ status: res.status });
}

/* =======================
   Função auxiliar
======================= */
function show(data) {
  document.getElementById("responseArea").value =
    JSON.stringify(data, null, 2);
}