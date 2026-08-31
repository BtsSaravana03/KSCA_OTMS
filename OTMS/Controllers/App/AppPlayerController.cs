using OTMS.Interface;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Net.Http;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/player")]
    public class AppPlayerController : Controller
    {
        private readonly MasterDAL tms = new MasterDAL("OTMSApp");
        [Route("GetPlayerBySearch")]
        [HttpGet]
        public JsonResult Getplayernamelike(string query)
        {
            try
            {
                DataTable dt = tms.GetDataTable("select UID,PlayerName,Playerid from Playerprofile where PlayerName like '%" + query + "%'");
                return Json(dt.ToJson(), JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new DataTable().ToJson(), JsonRequestBehavior.AllowGet);
            }

        }
        [Route("squad")]
        [HttpGet]
        public JsonResult GetSquad(int compid,int matchid)
        {
            var ds = new DataSet();
            try
            {
                string q = string.Format("Exec SP_Get_Match_squad  @Compid='{0}',@Matchid='{1}',@category='Batting'", compid,matchid);
                ds = tms.GetDataSet(q);
                return Json(new { status = true, data = ds.ToJson() }, JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
        [HttpGet]
        [Route("GetStatsByUID")]
        public JsonResult GetStatsByUID(string uid)
        {
            try
            {
                IList<PlayerStatsResponse> PlayerStats = new List<PlayerStatsResponse>();
                string FsaPlayerID = tms.GetSingleValue($"SELECT FSA_ID FROM PLAYERPROFILE WHERE UID='{uid}'");
                DataTable dt = tms.GetDataTable($"SELECT fv.MatchID as TmsMatchID,max(m.FSA_MatchID) as FsaMatchId,COUNT(fv.FormID) AS FormCount FROM Form_desc_Values fv JOIN Matches M on M.Matchid = fv.MatchID WHERE fv.KSCA_ID = '{uid}' GROUP BY fv.MatchID");
                if (!string.IsNullOrWhiteSpace(FsaPlayerID))
                {
                    int fsaId = Convert.ToInt32(FsaPlayerID);
                    using (var client = new HttpClient())
                    {
                        var response = client.GetAsync($"https://staging.cricket-21.com/CricketAPI/api/otms/GetOTMSplayerstatFSA?playerid={FsaPlayerID}&client=KSCA").Result;
                        if (response.IsSuccessStatusCode)
                        {
                            var json = response.Content.ReadAsStringAsync().Result;
                            var player = Newtonsoft.Json.JsonConvert.DeserializeObject<PlayerStatsResponse>(json);
                            PlayerStats.Add(player);
                        }
                    }
                    if (PlayerStats.Count > 0)
                    {
                        IList<OverAllStats> PlayerOverallList = PlayerStats[0].OverAll;
                        IList<MatchStats> matches = PlayerStats[0].Matches;
                        IList<CompetitionStats> competitions = PlayerStats[0].Competition;

                        //Assign Overall forms
                        int totalForms = dt.AsEnumerable().Sum(row => row.Field<int?>("FormCount") ?? 0);
                        foreach (var player in PlayerOverallList)
                        {
                            player.Forms = totalForms;
                        }
                        //Assign Matchwise forms
                        foreach (DataRow dr in dt.Rows)
                        {
                            int matchid = Convert.ToInt32(dr["FsaMatchId"]);
                            int forms = Convert.ToInt32(dr["FormCount"]);

                            // Find the match
                            var matchToUpdate = matches.FirstOrDefault(m => m.MatchId == matchid);
                            if (matchToUpdate != null)
                            {
                                matchToUpdate.Forms = forms;
                                var competitionToUpdate = competitions.FirstOrDefault(c => c.CompID == matchToUpdate.CompID);
                                if (competitionToUpdate != null)
                                {
                                    competitionToUpdate.Forms += forms;
                                }
                            }
                        }
                        return Json(new { status = true, data = new { overall = PlayerOverallList, matchwise = matches, compwise = competitions } }, JsonRequestBehavior.AllowGet);
                    }
                }
                return Json(new { status = true, data = new { overall = new List<object>(), matchwise = new List<object>(), compwise = new List<object>() } }, JsonRequestBehavior.AllowGet);
            }

            catch (Exception ex)
            {
                return Json(new { status = false, message = ex.Message }, JsonRequestBehavior.AllowGet);
            }
        }
    }
}
