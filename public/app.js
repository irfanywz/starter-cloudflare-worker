fetch("/api/health")
  .then((r) => r.json())
  .then(
    (j) =>
      (document.getElementById("health").textContent = JSON.stringify(j.data, null, 2)),
  )
  .catch(
    () => (document.getElementById("health").textContent = "API tidak terjangkau"),
  );
