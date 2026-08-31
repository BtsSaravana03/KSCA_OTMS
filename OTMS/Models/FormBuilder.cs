using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Models
{
    public class FormBuilder
    {
        public string Formdata { get; set; }
        public string FormName { get; set; }
        public string key { get; set; }
        public string value { get; set; }
        public string updateQuery { get; set; }
        public int Assignto { get; set; }
        public string Category { get; set; }
    }
    public class textField
    {
        public string type { get; set; }
    }

    public class KSCAFixture
    {
        public string CompetitionID { get; set; }
        public string MatchID { get; set; }
        public string MatchDate { get; set; }
        public string MatchTime { get; set; }
        public string MatchName { get; set; }
        public string FirstBattingTeamID { get; set; }
        public string FirstBattingTeamName { get; set; }
        public string SecondBattingTeamID { get; set; }
        public string SecondBattingTeamName { get; set; }
        public string GroundName { get; set; }
        public string DivisionID { get; set; }
        public int Matchstatus { get; set; }
        public string HomeTeamLogo { get; set; }
        public string AwayTeamLogo { get; set; }
        public string AssignTo { get; set; }
    }
    public class TestModal
    {
        public string Camp { get; set; }
        public string Session { get; set; }
        public string UID { get; set; }
        public string FormId { get; set; }
        public string TestCol { get; set; }
        public string SelectedValue { get; set; }
        public string Comments { get; set; }
        public string Trial3 { get; set; }
        public string Trial1 { get; set; }
        public string Trial4 { get; set; }
        public string Trial2 { get; set; }
        public string Trial5 { get; set; }
        public string Trial6 { get; set; }
        public string Trial7 { get; set; }
        public string Trial8 { get; set; }
        public string Trial9 { get; set; }
        public string Trial10 { get; set; }
        public string Trial11 { get; set; }
        public string Trial12 { get; set; }
        public string Trial13 { get; set; }
        public string Trial14 { get; set; }
        public string Trial15 { get; set; }
    }



}