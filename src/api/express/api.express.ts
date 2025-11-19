import type { Api } from "../api.js";
import type { Express } from "express";
import express from "express";

export class ApiExpress implements Api {
  private constructor(readonly app: Express) {}

  public static build() {
    const app = express();
    app.use(express.json());
    return new ApiExpress(app);
  }

  public async addGetRoute(
    path: string,
    handler: (req: express.Request, res: express.Response) => Promise<void>
  ) {
    this.app.get(path, handler);
  }
  public async addPostRoute(
    path: string,
    handler: (req: express.Request, res: express.Response) => Promise<void>
  ) {
    this.app.post(path, handler);
  }
  public async start(port: number): Promise<void> {
    return new Promise((resolve) => {
      this.app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
        this.printRoutes();
        resolve();
      });
    });
  }

  private printRoutes() {
    try {
      if (!this.app._router || !this.app._router.stack) {
        console.log("Routes: (unable to print routes)");
        return;
      }
      const routes = this.app._router.stack
        .filter((r: any) => r.route)
        .map((r: any) => {
          return {
            path: r.route.path,
            method: r.route.stack[0].method,
          };
        });
      console.log("Routes:", routes);
    } catch (error) {
      console.log("Routes: (unable to print routes)");
    }
  }
}
