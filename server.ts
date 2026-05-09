import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Admission Data
  const admissionData = {
    schools: [
      { id: "HUST", name: "Đại học Bách Khoa Hà Nội", location: "Hà Nội", type: "Công lập" },
      { id: "NEU", name: "Đại học Kinh tế Quốc dân", location: "Hà Nội", type: "Công lập" },
      { id: "VNU-UET", name: "Đại học Công nghệ - ĐHQGHN", location: "Hà Nội", type: "Công lập" },
      { id: "VNU-HCMUS", name: "Đại học Khoa học Tự nhiên - ĐHQG HCM", location: "TP. HCM", type: "Công lập" },
      { id: "UEH", name: "Đại học Kinh tế TP. HCM", location: "TP. HCM", type: "Công lập" },
      { id: "FTU", name: "Đại học Ngoại thương", location: "Hà Nội/HCM", type: "Công lập" }
    ],
    majors: [
      { id: "CS", name: "Khoa học máy tính", schoolId: "HUST", score2023: 29.42, description: "Nghiên cứu về thuật toán, cấu trúc dữ liệu và phát triển phần mềm." },
      { id: "AI", name: "Trí tuệ nhân tạo", schoolId: "VNU-UET", score2023: 28.5, description: "Chuyên sâu về học máy, xử lý ngôn ngữ tự nhiên và robot." },
      { id: "FIN", name: "Tài chính ngân hàng", schoolId: "NEU", score2023: 27.5, description: "Quản lý dòng tiền, đầu tư và hệ thống ngân hàng." },
      { id: "LOG", name: "Logistics và Quản lý chuỗi cung ứng", schoolId: "FTU", score2023: 28.2, description: "Quản lý vận chuyển và tối ưu hóa quy trình cung ứng toàn cầu." },
      { id: "MAR", name: "Marketing", schoolId: "UEH", score2023: 27.0, description: "Nghiên cứu thị trường và quảng bá sản phẩm/dịch vụ." }
      
    ]
  };

  // API Routes
  app.get("/api/admission-info", (req, res) => {
    res.json(admissionData);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
