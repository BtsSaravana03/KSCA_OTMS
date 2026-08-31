using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/auth")]
    public class AppLoginController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        [HttpGet]
        [Route("login/{username}/{password}")]
        public JsonResult PlayerLogin(string username,string password)
        {
            try
            {
                DataTable dt = tms.GetDataTable($"EXEC Sp_AppLogin @USERNAME='{username.Replace("'","''")}',@PASSWORD='{password.Replace("'", "''")}'");
                if (dt.Rows.Count > 0)
                {
                    var _data = new { 
                        userName = dt.Rows[0]["USERNAME"].ToString(),
                        userID = Convert.ToInt32(dt.Rows[0]["USERID"]),
                        displayName = dt.Rows[0]["FULLNAME"].ToString(),
                        gender = dt.Rows[0]["GENDER"].ToString(),
                        roleID = Convert.ToInt32(dt.Rows[0]["ROLE"])
                    };
                    return Json(ApiResponse.Ok(_data), JsonRequestBehavior.AllowGet);
                }
                return Json(ApiResponse.Ok(null,"User Not Found"), JsonRequestBehavior.AllowGet);
            }
            catch(Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }
    }
}