// Minimal standalone Worker entry for a separate D1-backed room server.
import {handle} from './rooms.mjs'
export default {
  async fetch(request,env) {
    return new URL(request.url).pathname==='/api/room'
      ? handle(request,env.DB)
      : new Response("Not found",{status:404})
  }
}

