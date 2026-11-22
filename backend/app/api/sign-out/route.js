import { corsHeaders } from "@/lib/corsHeaders";

import { deleteSession } from "@/lib/session";


export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}


export async function DELETE() {
   await deleteSession()
  

   return Response.json({
    message: "نشست با موفقیت حذف شد!"
   },{
    status: 200,
    headers: corsHeaders
   })
   
}
