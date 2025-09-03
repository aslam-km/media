const jsonServer=require('json-server')

const MpServer=jsonServer.create()

const MiddleWare=jsonServer.defaults()

const route=jsonServer.router('db.json')

const PORT=process.env.PORT || 3000

MpServer.use(MiddleWare)
MpServer.use(route)

MpServer.listen(PORT,()=>{
    console.log(`MP server running at port:${PORT} and waiting for client request`);
    
})