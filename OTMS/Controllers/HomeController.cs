using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;

namespace OTMS.Controllers
{
    
    public class HomeController : Controller
    {
        MasterDAL otms = new MasterDAL("OTMS");
        //GENERICS API's CAN BE USED HERE
        public JsonResult GetCalendarEvents()
        {
            Userlogin userlogin = new Userlogin();
            string userId = userlogin.GetUserID().ToString();
            string roleId = userlogin.GetUserRoleID().ToString();
            var dt = new DataTable();
            try
            {
                //dt = otms.GetDataTable(string.Format("SELECT SessionId,'event' as type,convert(varchar,sessiondate,23) as date ,Session_Name,Assign_User as UserId,Assign_Role as Role FROM Session_Master WHERE sessionDate is not null"));
                //dt = otms.GetDataTable(string.Format("EXEC Sp_getCalenderEvents @Userid={0}", userId));
                if (roleId == "3")
                {
                    dt = otms.GetDataTable(string.Format("SELECT Id, CONVERT(VARCHAR, Sessiondate, 23) AS [Date], 'event' AS [type], GroupName AS Activity, '#' + CONVERT(VARCHAR(MAX), CRYPT_GEN_RANDOM(3), 2) AS Color, (LEN(GroupPlayers) - LEN(REPLACE(GroupPlayers, ',', '')) + 1) AS PlayerCount, CASE WHEN (LEN(GroupPlayers) - LEN(REPLACE(GroupPlayers, ',', '')) + 1) = 1 THEN '1 Player has Participated' WHEN (LEN(GroupPlayers) - LEN(REPLACE(GroupPlayers, ',', '')) + 1) > 1 THEN CAST((LEN(GroupPlayers) - LEN(REPLACE(GroupPlayers, ',', '')) + 1) AS VARCHAR) + ' Players have Participated' ELSE 'No Players have Participated' END AS [Description] FROM CoachSessionGroups WHERE CoachId = {0}", userId));
                }
            }
            catch(Exception Ex)
            {
                throw Ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
        public JsonResult getSeason()
        {
            var dt = new DataTable();
            try
            {
                dt = otms.GetDataTable(string.Format("SELECT SM.*, CAST(CASE WHEN CR.id IS NOT NULL THEN 1 ELSE 0 END AS BIT) AS IsCurrentSeason FROM SeasonMaster SM LEFT JOIN CurrentSeason CR ON CR.id=SM.Id ORDER BY SM.ID DESC"));
            }
            catch (Exception Ex)
            {
                throw Ex;
            }
            return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
        }
    }
}