using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/competition-data")]
    public class CompetitionDataController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        public class TournamentReport
        {
            public int CompID { get; set; }
            public string RefCompID { get; set; }
            public string CompName { get; set; }
            public string FromDate { get; set; }
            public string ToDate { get; set; }
            public int DurationDays { get; set; }
            public int TotalMatches { get; set; }
            public int AssignedMatches { get; set; }
            public string AssignedUserIDs { get; set; }
            public string AssignedUserNames { get; set; }
            public int? FormSubmitted { get; set; }
            public int? FormSaved { get; set; }
            public string LastSubmitted { get; set; }
            public string LastSubmittedN { get; set; }
            public int? PlayersEvaluated { get; set; }
            public int? PlayersCount { get; set; }
            public string Status { get; set; }
        }
        [HttpGet]
        [Route("get")]
        public JsonResult GetTournamentReport()
        {
            List<TournamentReport> TournamentList = new List<TournamentReport>();
            try
            {
                DataTable dt = tms.GetDataTable(string.Format("Exec [SP_getAssingedforComp]"));
                foreach (DataRow dr in dt.Rows)
                {
                    TournamentList.Add(new TournamentReport
                    {
                        CompID = Convert.ToInt32(dr["CompId"]),
                        RefCompID = dr["RefCompID"].ToString(),
                        CompName = dr["CompName"].ToString(),
                        DurationDays = Convert.ToInt32(dr["DurationDays"]),
                        TotalMatches = Convert.ToInt32(dr["Totalmatches"]),
                        AssignedMatches = Convert.ToInt32(dr["AssignedMatches"]),
                        AssignedUserIDs = dr["Assigned_UserId"].ToString(),
                        AssignedUserNames = dr["Assigned_UserName"].ToString(),
                        FormSubmitted = Convert.ToInt32(dr["FORMCOUNT"]),
                        FormSaved = Convert.ToInt32(dr["FORMCOUNTSAVED"]),
                        LastSubmitted = dr["LASTSUBMITTED"].ToString(),
                        LastSubmittedN = dr["LASTSUBMITTEDN"].ToString(),
                        PlayersEvaluated = Convert.ToInt32(dr["SUBMITTED_PLAYER"]),
                        PlayersCount = Convert.ToInt32(dr["TotalPlayers"]),
                        FromDate = dr["FromDate"].ToString(),
                        ToDate = dr["ToDate"].ToString(),
                        Status = dr["Status"].ToString(),
                    });
                }
                return Json(ApiResponse.Ok(TournamentList),JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message));
            }
        }

        [Route("getbymatchtype/{matchtype}")]
        [HttpGet]
        public JsonResult GetCompByMatchType(string matchtype)
        {
            try
            {
                string query = $"SELECT c.compid AS Id, c.Name,C.FSA_CompID AS FSAID FROM Competition c WHERE c.compid IN ( SELECT m.competitionid FROM matches m WHERE CONVERT(date, m.matchdate) >= '2023-05-01' AND m.matchtypeid IN ( SELECT x.value('.', 'INT') AS Id FROM ( SELECT CAST('<i>' + REPLACE('{matchtype}', ',', '</i><i>') + '</i>' AS XML) ) AS T(xmlCol) CROSS APPLY T.xmlCol.nodes('/i') AS A(x) ) );";
                DataTable dt = tms.GetDataTable(query);
                return Json(ApiResponse.Ok(dt.ToJson()), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail(ex.Message), JsonRequestBehavior.AllowGet);
            }
        }
        [Route("get-comp-players/{compid}")]
        [HttpGet]
        public JsonResult GetCompPlayers(string compid)
        {
            try
            {
                DataTable dt = tms.GetDataTable($"SELECT cs.Competitionid,cs.Teamid,pp.PlayerName,PP.FSA_ID as FSAID,PP.UID,PP.PlayerId FROM CompetitionSquad CS JOIN PlayerProfile pp on pp.PlayerId = cs.PlayerId JOIN Competition c on c.CompId = cs.Competitionid where c.FSA_CompID='{compid}'");
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new DataTable(), JsonRequestBehavior.AllowGet);
            }
        }
    }
}
