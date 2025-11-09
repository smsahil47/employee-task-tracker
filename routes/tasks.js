import express from "express"
import { body, validationResult } from "express-validator"
import Task from "../models/Task.js"

const router = express.Router()

router.post(
  "/",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("assignedTo").notEmpty().withMessage("Assigned to is required"),
    body("dueDate")
      .custom((value) => {
        if (!value) return false
        const date = new Date(value)
        return date instanceof Date && !isNaN(date.getTime())
      })
      .withMessage("Valid due date is required"),
    body("status").isIn(["Pending", "In Progress", "Completed"]).withMessage("Invalid status"),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { title, description, assignedTo, status, dueDate } = req.body

      const task = new Task({
        title,
        description,
        assignedTo,
        status,
        dueDate: new Date(dueDate),
        userId: req.user.id,
      })

      await task.save()
      res.status(201).json({ message: "Task created successfully", task })
    } catch (error) {
      res.status(500).json({ error: "Failed to create task", message: error.message })
    }
  },
)

router.get("/", async (req, res) => {
  try {
    const { status, sortBy, search } = req.query

    const filter = { userId: req.user.id }

    if (status && status.trim()) {
      filter.status = status.trim()
    }

    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { assignedTo: { $regex: search.trim(), $options: "i" } },
      ]
    }

    let query = Task.find(filter)

    if (sortBy === "dueDate") {
      query = query.sort({ dueDate: 1 })
    } else {
      query = query.sort({ createdAt: -1 })
    }

    const tasks = await query
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks", message: error.message })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id })

    if (!task) {
      return res.status(404).json({ error: "Task not found" })
    }

    res.json(task)
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" })
    }
    res.status(500).json({ error: "Failed to fetch task", message: error.message })
  }
})

router.put(
  "/:id",
  [
    body("status").optional().isIn(["Pending", "In Progress", "Completed"]).withMessage("Invalid status"),
    body("dueDate")
      .optional()
      .custom((value) => {
        if (!value) return true
        const date = new Date(value)
        return date instanceof Date && !isNaN(date.getTime())
      })
      .withMessage("Valid due date is required"),
    body("title").optional().notEmpty().withMessage("Title cannot be empty"),
    body("assignedTo").optional().notEmpty().withMessage("Assigned to cannot be empty"),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { title, description, assignedTo, status, dueDate } = req.body

      const task = await Task.findOne({ _id: req.params.id, userId: req.user.id })

      if (!task) {
        return res.status(404).json({ error: "Task not found" })
      }

      if (title !== undefined) task.title = title
      if (description !== undefined) task.description = description
      if (assignedTo !== undefined) task.assignedTo = assignedTo
      if (status !== undefined) task.status = status
      if (dueDate !== undefined) task.dueDate = new Date(dueDate)
      task.updatedAt = Date.now()

      await task.save()
      res.json({ message: "Task updated successfully", task })
    } catch (error) {
      if (error.name === "CastError") {
        return res.status(400).json({ error: "Invalid task ID" })
      }
      res.status(500).json({ error: "Failed to update task", message: error.message })
    }
  },
)

router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id })

    if (!task) {
      return res.status(404).json({ error: "Task not found" })
    }

    res.json({ message: "Task deleted successfully" })
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" })
    }
    res.status(500).json({ error: "Failed to delete task", message: error.message })
  }
})

export default router
