const authenticate = require("./auth");
const {
  addNoteHandler,
  getAllNotesHandler,
  getNoteByIdHandler,
  editNoteByIdHandler,
  deleteNoteByIdHandler,
} = require("./handler");

const routes = [
  {
    method: "POST",
    path: "/notes",
    options: { pre: [{ method: authenticate }] },
    handler: addNoteHandler,
  },
  {
    method: "GET",
    path: "/notes",
    options: { pre: [{ method: authenticate }] },
    handler: getAllNotesHandler,
  },
  {
    method: "GET",
    path: "/notes/{id}",
    options: { pre: [{ method: authenticate }] },
    handler: getNoteByIdHandler,
  },
  {
    method: "PUT",
    path: "/notes/{id}",
    options: { pre: [{ method: authenticate }] },
    handler: editNoteByIdHandler,
  },
  {
    method: "DELETE",
    path: "/notes/{id}",
    options: { pre: [{ method: authenticate }] },
    handler: deleteNoteByIdHandler,
  },
];

module.exports = routes;
