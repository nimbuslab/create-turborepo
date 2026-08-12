import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config = {
  plugins: {
    "@tailwindcss/postcss": {
      // Scan from monorepo root to find classes in packages/ui
      base: path.resolve(__dirname, "../../"),
    },
  },
};

export default config;
