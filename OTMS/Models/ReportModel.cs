using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace OTMS.Models
{
    public class ReportModel
    {
        public PlayerModal Model { get; }
        public ReportModel(PlayerModal model)
        {
            Model = model;
        }
        
    }
}