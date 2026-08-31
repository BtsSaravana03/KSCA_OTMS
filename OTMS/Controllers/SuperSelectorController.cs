using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers
{
    public class SuperSelectorController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        public ActionResult SelectorInterface()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult EvaluatePlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult GetForms()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult ViewPlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult PlayerDetails()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult ComparePlayers()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }
        public ActionResult FavoritesList()
        {
            Userlogin userlogin = new Userlogin();
            string RoleID = userlogin.GetUserRoleID().ToString();
            string UserId = userlogin.GetUserID().ToString();
            return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
        }

        public ActionResult EditForm()
        {
            //Userlogin userlogin = new Userlogin();
            //string RoleID = userlogin.GetUserRoleID().ToString();
            //string UserId = userlogin.GetUserID().ToString();
            //return (string.IsNullOrWhiteSpace(RoleID)) || (string.IsNullOrWhiteSpace(UserId)) || (RoleID != "6") ? this.RedirectToAction("Index", "Login") : (ActionResult)this.View();
            return View();
        }
        public ActionResult getreportNew()
        {
            var ds = new DataTable();
            try
            {
                string q = string.Format("EXEC [SP_GetFormReports_superselector] ");
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult AddToList(string playername,string playerid,string SelectionName)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            string Result;
            try
            {
                var exist2 = string.Format("SELECT COUNT(*) FROM Selector_Players WHERE Playerid={0} and Userid = {1} and SelectionName = '{2}'", playerid,UserId, SelectionName);
                var isexist = otms.GetSingleValue(exist2);
                if (isexist == "0")
                {
                    string q = string.Format("INSERT INTO Selector_Players (PLAYERID,PLAYERNAME,USERID,SelectionName) VALUES ({0},'{1}',{2},'{3}')", playerid,playername, UserId, SelectionName);
                    var res2 = otms.ExecuteQuery(q);
                    if (res2)
                        Result = "Success";
                    else
                        Result = "Error";
                }
                else
                {
                    Result = "Added";
                }
               

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(Result, JsonRequestBehavior.AllowGet);
        }
        public ActionResult getFavoritesFromList()
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            var ds = new DataTable();
            try
            {
                string q = string.Format("SELECT * FROM Selector_Players WHERE USERID = "+UserId);
                ds = otms.GetDataTable(q);

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(ds.ToJson(), JsonRequestBehavior.AllowGet);
        }
    }
}