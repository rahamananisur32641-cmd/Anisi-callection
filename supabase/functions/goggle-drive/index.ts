import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { handleGoogleDrive } from "./google-drive.ts";
serve(handleGoogleDrive);
