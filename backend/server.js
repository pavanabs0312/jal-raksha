import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import analyzeRisk from "./aiAnalysis.js";

dotenv.config();

const app = express();

/* ========================================
   SUPABASE CONNECTION
======================================== */

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);


/* ========================================
   MIDDLEWARE
======================================== */

app.use(cors());
app.use(express.json());


/* ========================================
   TEST API
======================================== */

app.get("/", (req, res) => {
  res.send("JAL-RAKSHA Backend Server Running 🚀");
});


/* ========================================
   GET ALL HEALTH REPORTS
======================================== */

app.get("/api/reports", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("health_reports")
      .select("*")
      .order("created_at", {
        ascending: false
      });

    if (error) {
      console.error("Fetch Error:", error);

      return res.status(500).json({
        message: "Failed to fetch reports",
        error: error.message
      });
    }

    res.json(data || []);

  } catch (error) {
    console.error("Server Error:", error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


/* ========================================
   CREATE HEALTH REPORT
======================================== */

app.post("/api/reports", async (req, res) => {
  try {
    const report = req.body;

    console.log("New Health Report Received:");
    console.log(report);


    /* AI RISK ANALYSIS */

    const riskResult = analyzeRisk(report);

    console.log("AI Risk Analysis:");
    console.log(riskResult);


    /* SAVE TO SUPABASE */

    const { data, error } = await supabase
      .from("health_reports")
      .insert([
        {
          name: report.name,
          mobile: report.mobile,
          location: report.location,
          issue_type: report.issueType,
          severity: report.severity,
          description: report.description,
          risk_score: riskResult.riskScore,
          risk_level: riskResult.riskLevel,
          status: "New"
        }
      ])
      .select();


    if (error) {
      console.error("Supabase Insert Error:", error);

      return res.status(500).json({
        message: "Failed to save report",
        error: error.message
      });
    }


    res.status(201).json({
      message: "Health Report Saved Successfully",
      data: data
    });

  } catch (error) {
    console.error("Report Error:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});


/* ========================================
   UPDATE REPORT STATUS
======================================== */

app.patch("/api/reports/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;


    /* CHECK STATUS */

    if (!status) {
      return res.status(400).json({
        message: "Status is required"
      });
    }


    /* ALLOWED STATUS VALUES */

    const allowedStatuses = [
      "New",
      "Reviewed",
      "Resolved"
    ];


    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }


    /* UPDATE SUPABASE */

    const { data, error } = await supabase
      .from("health_reports")
      .update({
        status: status
      })
      .eq("id", id)
      .select();


    if (error) {
      console.error("Status Update Error:", error);

      return res.status(500).json({
        message: "Failed to update report status",
        error: error.message
      });
    }


    /* CHECK IF REPORT EXISTS */

    if (!data || data.length === 0) {
      return res.status(404).json({
        message: "Report not found"
      });
    }


    res.json({
      message: "Report status updated successfully",
      data: data
    });

  } catch (error) {
    console.error("Status Server Error:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});


/* ========================================
   SERVER
======================================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `JAL-RAKSHA Backend Server running on port ${PORT}`
  );
});