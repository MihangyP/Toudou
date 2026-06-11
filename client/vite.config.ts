import {defineConfig} from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

const config = defineConfig({
	plugins: [
		react(),
		tailwindcss(),
	],
	server: {
		port: 6969,
		open: false
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		}
	}
})

export default config
