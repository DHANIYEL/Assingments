import express from "express";

const app = express();

const requests = [
  { userId: 1, endpoint: "/api/users", timestamp: 1000 },
  { userId: 1, endpoint: "/api/users", timestamp: 1003 },
  { userId: 2, endpoint: "/api/posts", timestamp: 1005 },
  { userId: 1, endpoint: "/api/users", timestamp: 7000 },
];
// app.get("/", (req, res) => {
//   try {
//     const timeSort = requests.sort((a, b) => a.timestamp - b.timestamp);
//     const limit = timeSort.filter((request) => request.timestamp > 5000);
//     console.log(limit)
//     const duplicate = timeSort.filter(
//       (request) => request.userId === 1 && request.endpoint === "/api/users",
//     );
//     res.json(duplicate);
//   } catch (error) {
//     console.log(error);
//   }
// });
app.get("/", (req, res) => {
  try {
    const duplicate = requests.filter(
      (request) =>
        request.userId === request.userId &&
        request.endpoint === request.endpoint,
    );
    const sortduplicate = duplicate.sort((a, b) => a.timestamp - b.timestamp);
    if (sortduplicate.length > 1) {
      const limit = sortduplicate.filter((request) => request.timestamp > 5000);
      res.json(limit);
    }
  } catch (error) {
    console.log(error);
  }
});

app.listen(3000, () => {
  console.log("Example app listening on port 3000!");
});

export default app;
