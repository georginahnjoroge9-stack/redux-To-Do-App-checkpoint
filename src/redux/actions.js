// Action Types

export const ADD_TASK = "ADD_TASK";

export const TOGGLE_TASK = "TOGGLE_TASK";

export const EDIT_TASK = "EDIT_TASK";

export const SET_FILTER = "SET_FILTER";

// Add new task

export const addTask = (description) => ({
  type: ADD_TASK,

  payload: {
    id: Date.now(),

    description,

    isDone: false,
  },
});

// Mark done / not done

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,

  payload: id,
});

// Edit task

export const editTask = (id, newDescription) => ({
  type: EDIT_TASK,

  payload: { id, newDescription },
});

// Filter tasks

export const setFilter = (filter) => ({
  type: SET_FILTER,

  payload: filter,
});
