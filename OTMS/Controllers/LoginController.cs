using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.SessionState;

namespace OTMS.Controllers
{
    public class LoginController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        // GET: Login
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult GetUserDetails()
        {
            try
            {
                var dt = new DataTable();
                Userlogin userlogin = new Userlogin();
                string userid = userlogin.GetUserID().ToString();
                UserDetails Details = GetUserInfo(userid);
                if (!string.IsNullOrWhiteSpace(userid))
                {
                    return Json(Details, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return Json(new { ERROR = true }, JsonRequestBehavior.AllowGet);
                }
            }

            catch
            {
                return Json(new { ERROR = true }, JsonRequestBehavior.AllowGet);
            }
        }
        public class UserDetails
        {
            public string UserId { get; set; }
            public string Role { get; set; }
            public string USERNAME { get; set; }
            public string FULLNAME { get; set; }
            public string RoleName { get; set; }
            public string UID { get; set; }
            public string Gender { get; set; }
            public string AgeCategory { get; set; }
            public bool ERROR { get; set; }
        }
        [OutputCache(VaryByParam = "userid")]
        public UserDetails GetUserInfo(string userid)
        {
            UserDetails userDetails = new UserDetails();
            try
            {
                string query = $@"SELECT U.*, R.Name AS RoleName FROM TBL_USER U JOIN Role_Master R ON U.ROLE = R.Id WHERE U.USERID = {userid} AND (U.UserAccess = 1 OR U.UserAccess = 3)";
                DataTable dt = otms.GetDataTable(query);
                if(dt.Rows.Count > 0)
                {
                    DataRow row = dt.Rows[0];
                    userDetails = new UserDetails
                    {
                        UserId = row["USERID"].ToString(),
                        Role = row["ROLE"].ToString(),
                        USERNAME = row["USERNAME"].ToString(),
                        FULLNAME = row["FULLNAME"].ToString(),
                        RoleName = row["ROLENAME"].ToString(),
                        UID = row["UID"].ToString(),
                        Gender = row["Gender"].ToString(),
                        AgeCategory = row["AGECATEGORY"].ToString(),
                        ERROR = false
                    };
                }
                else
                {
                    userDetails.ERROR = true;
                }
            }
            catch
            {
                userDetails.ERROR = true;
            }

            return userDetails;
        }

        public ActionResult ValidateUser(string User, string pass)
        {
            Userlogin userlogin = new Userlogin();
            userlogin.assingID();
            string result = "Failed";
            int Userid, Role = 0, UserTypeID = 0;
            try
            {
                string loginquery = String.Format("EXEC Sp_LoginUser @USERNAME='{0}',@PASSWORD='{1}'", User.Replace("'", "''"), pass.Replace("'", "''"));
                DataTable datatable = otms.GetDataTable(loginquery);


                if (datatable.Rows.Count > 0)
                {
                    DateTime currentDateTime = DateTime.Now;
                    string formattedDateTime = currentDateTime.ToString("yyyy-MM-dd HH:mm:ss");
                    Userid = Convert.ToInt32(datatable.Rows[0]["USERID"]);
                    Role = Convert.ToInt32(datatable.Rows[0]["ROLE"]);
                    UserTypeID = Convert.ToInt32(datatable.Rows[0]["USERTYPEID"]);
                    var res = otms.ExecuteQuery(string.Format("UPDATE TBL_USER SET LastLogin='{0}' WHERE USERID={1}", formattedDateTime, Userid));
                    result = "Success";
                    userlogin.assignUserID(Userid, Role, UserTypeID);
                }
                else
                {
                    result = "Failed";
                }
            }
            catch (Exception ex)
            {
                result = "Failed";
                throw ex;
            }

            return Json(new { result = result, Role = Role.ToString() }, JsonRequestBehavior.AllowGet);
        }

        public ActionResult ChangePassword(string OldPassword, string NewPassword)
        {
            Userlogin userlogin = new Userlogin();
            var userid = userlogin.GetUserID().ToString();
            string result = "Failed";
            try
            {
                string loginquery = " SELECT * FROM TBL_User WHERE USERID = " + userid;
                DataTable datatable = otms.GetDataTable(loginquery);


                if (datatable.Rows.Count > 0)
                {
                    string pass = datatable.Rows[0]["PASSWORD"].ToString();
                    if (pass == OldPassword)
                    {
                        string UpdateQuery = string.Format("Update Tbl_User set password = '{0}' where userid = {1}", NewPassword, userid);
                        var res = otms.ExecuteQuery(UpdateQuery);
                        if (res)
                        {
                            result = "Success";
                        }
                        else
                        {
                            result = "Failed";
                        }
                    }
                    else
                    {
                        result = "PassError";
                    }
                    return Json(new { Result = result }, JsonRequestBehavior.AllowGet);
                }
                else
                {
                    return RedirectToAction("Index", "Login");
                }
            }
            catch (Exception ex)
            {
                result = "Failed";
                throw ex;
            }


        }
        public JsonResult NavbarColor(string color)
        {
            try
            {
                string filePath = Path.Combine(Server.MapPath("~/Content/JSON/settings.json"));
                var json = System.IO.File.ReadAllText(filePath);
                var jsonObj = JObject.Parse(json);
                if (jsonObj["Navbar"] != null)
                {
                    jsonObj["Navbar"] = color;
                }
                else
                {
                    jsonObj.Add("Navbar", color);
                }
                string output = JsonConvert.SerializeObject(jsonObj, Formatting.Indented);
                System.IO.File.WriteAllText(filePath, output);
                return Json("Success", JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json("Error", JsonRequestBehavior.AllowGet);
            }

        }
        public JsonResult ThemeChange(string color)
        {
            try
            {
                string filePath = Path.Combine(Server.MapPath("~/Content/JSON/settings.json"));
                var json = System.IO.File.ReadAllText(filePath);
                var jsonObj = JObject.Parse(json);
                if (jsonObj["Mode"] != null)
                {
                    jsonObj["Mode"] = color;
                }
                else
                {
                    jsonObj.Add("Mode", color);
                }
                string output = JsonConvert.SerializeObject(jsonObj, Formatting.Indented);
                System.IO.File.WriteAllText(filePath, output);
                return Json("Success", JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json("Error", JsonRequestBehavior.AllowGet);
            }

        }
    }
}